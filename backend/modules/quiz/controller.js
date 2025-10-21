const Quiz = require('./model');
const Course = require('../course/model');

const createQuiz = async (req, res) => {
  try {
    const { title, description, course, topics, dueDate } = req.body;
    
    if (!(await Course.findById(course))) {
      return res.status(400).json({ status: 'error', message: 'Course not found' });
    }
    
    const quiz = await Quiz.create({ title, description, course, topics, dueDate });
    await quiz.populate('course', 'title');
    await quiz.populate('topics', 'title');
    
    res.status(201).json({
      status: 'success',
      message: 'Quiz created successfully',
      data: { quiz }
    });
  } catch (error) {
    res.status(500).json({ status: 'error', message: 'Error creating quiz' });
  }
};

const getAllQuizzes = async (req, res) => {
  try {
    const quizzes = await Quiz.find()
      .populate('course', 'title')
      .populate('topics', 'title')
      .sort({ dueDate: 1, createdAt: -1 });
    
    res.status(200).json({
      status: 'success',
      data: { quizzes }
    });
  } catch (error) {
    res.status(500).json({ status: 'error', message: 'Error fetching quizzes' });
  }
};

const getQuizById = async (req, res) => {
  try {
    const quiz = await Quiz.findById(req.params.id)
      .populate('course', 'title')
      .populate('topics', 'title');
    
    if (!quiz) {
      return res.status(404).json({ status: 'error', message: 'Quiz not found' });
    }
    
    res.status(200).json({
      status: 'success',
      data: { quiz }
    });
  } catch (error) {
    res.status(500).json({ status: 'error', message: 'Error fetching quiz' });
  }
};

const updateQuiz = async (req, res) => {
  try {
    const quiz = await Quiz.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    ).populate('course', 'title')
     .populate('topics', 'title');
    
    if (!quiz) {
      return res.status(404).json({ status: 'error', message: 'Quiz not found' });
    }
    
    res.status(200).json({
      status: 'success',
      message: 'Quiz updated successfully',
      data: { quiz }
    });
  } catch (error) {
    res.status(500).json({ status: 'error', message: 'Error updating quiz' });
  }
};

const deleteQuiz = async (req, res) => {
  try {
    const quiz = await Quiz.findByIdAndDelete(req.params.id);
    
    if (!quiz) {
      return res.status(404).json({ status: 'error', message: 'Quiz not found' });
    }
    
    res.status(200).json({
      status: 'success',
      message: 'Quiz deleted successfully'
    });
  } catch (error) {
    res.status(500).json({ status: 'error', message: 'Error deleting quiz' });
  }
};

module.exports = {
  createQuiz,
  getAllQuizzes,
  getQuizById,
  updateQuiz,
  deleteQuiz
};
