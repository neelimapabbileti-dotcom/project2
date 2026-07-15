const express = require('express');
const router = express.Router();
const Exam = require('../models/Exam');
const protect = require('../middleware/auth');

// @route   GET /api/exams
router.get('/', protect, async (req, res) => {
  try {
    const filter = { user: req.user._id };
    if (req.query.isTemporary !== undefined) {
      filter.isTemporary = req.query.isTemporary === 'true';
    }
    const exams = await Exam.find(filter).populate('subjectId');
    res.json(exams);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   POST /api/exams
router.post('/', protect, async (req, res) => {
  try {
    const { subject, subjectId, date, time, weightage, revisionDays, venue, isTemporary } = req.body;
    const exam = new Exam({
      user: req.user._id,
      subject, subjectId, date, time, weightage, revisionDays, venue, isTemporary
    });
    const createdExam = await exam.save();
    res.status(201).json(createdExam);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
