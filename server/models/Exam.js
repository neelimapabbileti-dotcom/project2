const mongoose = require('mongoose');

const examSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  subject: { type: String, required: true },
  subjectId: { type: mongoose.Schema.Types.ObjectId, ref: 'Subject' },
  date: { type: Date, required: true },
  time: { type: String, required: true },
  weightage: { type: Number, default: 0 },
  revisionDays: { type: Number, default: 1 },
  venue: { type: String },
  isTemporary: { type: Boolean, default: false }
});

module.exports = mongoose.model('Exam', examSchema);
