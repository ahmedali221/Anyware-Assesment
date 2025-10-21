const Course = require('./model');
const User = require('../user/model');

const createCourse = async (req, res) => {
  try {
    const { title, assignedUser, topics } = req.body;
    
    if (!(await User.findById(assignedUser))) {
      return res.status(400).json({ status: 'error', message: 'Assigned user not found' });
    }
    
    const course = await Course.create({ title, assignedUser, topics });
    await course.populate('assignedUser', 'name email');
    await course.populate('topics', 'title');
    
    res.status(201).json({
      status: 'success',
      message: 'Course created successfully',
      data: { course }
    });
  } catch (error) {
    res.status(500).json({ status: 'error', message: 'Error creating course' });
  }
};

const getAllCourses = async (req, res) => {
  try {
    const courses = await Course.find()
      .populate('assignedUser', 'name email')
      .populate('topics', 'title')
      .sort({ createdAt: -1 });
    
    res.status(200).json({
      status: 'success',
      data: { courses }
    });
  } catch (error) {
    res.status(500).json({ status: 'error', message: 'Error fetching courses' });
  }
};

const getCourseById = async (req, res) => {
  try {
    const course = await Course.findById(req.params.id)
      .populate('assignedUser', 'name email')
      .populate('topics', 'title');
    
    if (!course) {
      return res.status(404).json({ status: 'error', message: 'Course not found' });
    }
    
    res.status(200).json({
      status: 'success',
      data: { course }
    });
  } catch (error) {
    res.status(500).json({ status: 'error', message: 'Error fetching course' });
  }
};

const updateCourse = async (req, res) => {
  try {
    const course = await Course.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    ).populate('assignedUser', 'name email')
     .populate('topics', 'title');
    
    if (!course) {
      return res.status(404).json({ status: 'error', message: 'Course not found' });
    }
    
    res.status(200).json({
      status: 'success',
      message: 'Course updated successfully',
      data: { course }
    });
  } catch (error) {
    res.status(500).json({ status: 'error', message: 'Error updating course' });
  }
};

const deleteCourse = async (req, res) => {
  try {
    const course = await Course.findByIdAndDelete(req.params.id);
    
    if (!course) {
      return res.status(404).json({ status: 'error', message: 'Course not found' });
    }
    
    res.status(200).json({
      status: 'success',
      message: 'Course deleted successfully'
    });
  } catch (error) {
    res.status(500).json({ status: 'error', message: 'Error deleting course' });
  }
};

module.exports = {
  createCourse,
  getAllCourses,
  getCourseById,
  updateCourse,
  deleteCourse
};
