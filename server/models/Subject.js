const mongoose = require('mongoose');

const subjectSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  name: { type: String, required: true },
  emoji: { type: String, default: '📚' },
  color: { type: String, default: '#4F46E5' },
  difficulty: { type: String, enum: ['easy', 'medium', 'hard'], default: 'medium' },
  priority: { type: String, enum: ['low', 'medium', 'high'], default: 'medium' },
  chapters: [{ type: String }],
  hours: { type: Number, default: 0 },
  studied: { type: Number, default: 0 }
});

module.exports = mongoose.model('Subject', subjectSchema);
