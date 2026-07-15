const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const User = require('../models/User');

const Subject = require('../models/Subject');
const Exam = require('../models/Exam');

const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET || 'fallback_secret', { expiresIn: '30d' });
};

const seedUserData = async (userId) => {
  const existingSubjects = await Subject.find({ user: userId });
  if (existingSubjects.length > 0) return;

  const defaultSubjects = [
    { name: 'Mathematics', emoji: '📐', color: '#4F46E5', difficulty: 'hard', priority: 'high', chapters: ['Calculus','Linear Algebra','Probability','Statistics'], hours: 60, studied: 38 },
    { name: 'Physics', emoji: '⚛️', color: '#7C3AED', difficulty: 'hard', priority: 'high', chapters: ['Mechanics','Thermodynamics','Optics','Modern Physics'], hours: 50, studied: 28 },
    { name: 'Computer Science', emoji: '💻', color: '#06B6D4', difficulty: 'medium', priority: 'high', chapters: ['DSA','OS','DBMS','Networks','COA'], hours: 45, studied: 35 },
    { name: 'Chemistry', emoji: '🧪', color: '#10B981', difficulty: 'medium', priority: 'medium', chapters: ['Organic','Inorganic','Physical','Biochemistry'], hours: 40, studied: 22 },
    { name: 'English', emoji: '📚', color: '#F59E0B', difficulty: 'easy', priority: 'low', chapters: ['Grammar','Comprehension','Writing','Literature'], hours: 20, studied: 15 }
  ];

  const createdSubjects = [];
  for (const s of defaultSubjects) {
    const sub = await Subject.create({ ...s, user: userId });
    createdSubjects.push(sub);
  }

  const defaultExams = [
    { subject: 'Mathematics', date: '2026-07-28', time: '09:00', weightage: 40, revisionDays: 5, venue: 'Hall A' },
    { subject: 'Physics', date: '2026-08-02', time: '10:30', weightage: 35, revisionDays: 4, venue: 'Hall B' },
    { subject: 'Computer Science', date: '2026-08-08', time: '09:00', weightage: 30, revisionDays: 3, venue: 'Lab 1' },
    { subject: 'Chemistry', date: '2026-08-15', time: '11:00', weightage: 30, revisionDays: 3, venue: 'Hall C' },
    { subject: 'English', date: '2026-08-20', time: '09:00', weightage: 25, revisionDays: 2, venue: 'Hall A' }
  ];

  for (const e of defaultExams) {
    const matchedSub = createdSubjects.find(s => s.name === e.subject);
    await Exam.create({
      ...e,
      user: userId,
      subjectId: matchedSub ? matchedSub._id : null
    });
  }
};

// @route   POST /api/auth/register
router.post('/register', async (req, res) => {
  try {
    const { name, college, email, password, avatar } = req.body;
    const userExists = await User.findOne({ email });
    if (userExists) return res.status(400).json({ message: 'User already exists' });

    const user = await User.create({ name, college, email, password, avatar });
    if (user) {
      await seedUserData(user._id);
      res.status(201).json({
        _id: user._id,
        name: user.name,
        email: user.email,
        college: user.college,
        avatar: user.avatar,
        token: generateToken(user._id)
      });
    } else {
      res.status(400).json({ message: 'Invalid user data' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   POST /api/auth/login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });

    if (user && (await user.matchPassword(password))) {
      await seedUserData(user._id);
      res.json({
        _id: user._id,
        name: user.name,
        email: user.email,
        college: user.college,
        avatar: user.avatar,
        token: generateToken(user._id)
      });
    } else {
      res.status(401).json({ message: 'Invalid email or password' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
