const mongoose = require('mongoose');

const quizSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    maxlength: 100
  },
  description: {
    type: String,
    maxlength: 500
  },
  course: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Course',
    required: true
  },
  topics: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Topic'
  }],
  dueDate: {
    type: Date,
    required: true
  }
}, {
  timestamps: true
});

quizSchema.index({ course: 1 });
quizSchema.index({ dueDate: 1 });

module.exports = mongoose.model('Quiz', quizSchema);
