const express = require('express');
const router = express.Router();
const Subject = require('../models/Subject');
const protect = require('../middleware/auth');

// @route   GET /api/subjects
router.get('/', protect, async (req, res) => {
  try {
    const subjects = await Subject.find({ user: req.user._id });
    res.json(subjects);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   POST /api/subjects
router.post('/', protect, async (req, res) => {
  try {
    const { name, emoji, color, difficulty, priority, chapters, hours } = req.body;
    const subject = new Subject({
      user: req.user._id,
      name, emoji, color, difficulty, priority, chapters, hours
    });
    const createdSubject = await subject.save();
    res.status(201).json(createdSubject);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
