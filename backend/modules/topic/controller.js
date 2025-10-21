const Topic = require('./model');
const Course = require('../course/model');

const createTopic = async (req, res) => {
  try {
    const { title, course } = req.body;
    
    if (!(await Course.findById(course))) {
      return res.status(400).json({ status: 'error', message: 'Course not found' });
    }
    
    const topic = await Topic.create({ title, course });
    await topic.populate('course', 'title');
    
    res.status(201).json({
      status: 'success',
      message: 'Topic created successfully',
      data: { topic }
    });
  } catch (error) {
    res.status(500).json({ status: 'error', message: 'Error creating topic' });
  }
};

const getAllTopics = async (req, res) => {
  try {
    const { course } = req.query;
    const filter = course ? { course } : {};
    
    const topics = await Topic.find(filter)
      .populate('course', 'title')
      .sort({ createdAt: -1 });
    
    res.status(200).json({
      status: 'success',
      data: { topics }
    });
  } catch (error) {
    res.status(500).json({ status: 'error', message: 'Error fetching topics' });
  }
};



module.exports = {
  createTopic,
  getAllTopics,

};
