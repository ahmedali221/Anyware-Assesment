const mongoose = require('mongoose');
require('dotenv').config();

const User = require('./modules/user/model');
const Course = require('./modules/course/model');
const Topic = require('./modules/topic/model');

mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/anyware_db')
  .then(() => console.log('MongoDB connected for complete seeding'))
  .catch(err => console.error('MongoDB connection error:', err));

const usersData = [
  {
    name: 'Ahmed Ali',
    email: 'ahmed.ali@example.com',
    password: 'password123',
    role: 'teacher'
  },
  {
    name: 'Mostafa Mohamed',
    email: 'mostafa.mohamed@example.com',
    password: 'password123',
    role: 'teacher'
  },
  {
    name: 'Anyware Software User',
    email: 'anyware@example.com',
    password: 'password123',
    role: 'admin'
  }
];

const coursesData = [
  {
    title: 'Web Development Fundamentals',
    topics: [
      'HTML Basics and Structure',
      'CSS Styling and Layout',
      'JavaScript Fundamentals'
    ]
  },
  {
    title: 'React Development',
    topics: [
      'React Components and JSX',
      'State Management with Hooks',
      'React Router and Navigation'
    ]
  },
  {
    title: 'Node.js Backend Development',
    topics: [
      'Express.js Framework',
      'MongoDB and Mongoose',
      'Authentication and Security'
    ]
  }
];

async function seedAll() {
  try {
    console.log('Starting complete database seeding...');

    await User.deleteMany({});
    await Course.deleteMany({});
    await Topic.deleteMany({});
    console.log('Cleared existing data');

    const createdUsers = [];
    for (const userData of usersData) {
      const user = new User(userData);
      await user.save();
      createdUsers.push(user);
      console.log(`Created user: ${user.name} (${user.email}) - Role: ${user.role}`);
    }

    const teacherUser = createdUsers.find(user => user.name === 'Ahmed Ali');
    
    for (const courseData of coursesData) {
      const course = new Course({
        title: courseData.title,
        assignedUser: teacherUser._id
      });
      await course.save();
      console.log(`Created course: ${course.title}`);

      const topics = [];
      for (const topicTitle of courseData.topics) {
        const topic = new Topic({
          title: topicTitle,
          course: course._id
        });
        await topic.save();
        topics.push(topic._id);
        console.log(`  Created topic: ${topic.title}`);
      }

      course.topics = topics;
      await course.save();
    }

    console.log('Complete database seeding finished successfully!');
    console.log(`Created ${usersData.length} users and ${coursesData.length} courses with ${coursesData.reduce((total, course) => total + course.topics.length, 0)} topics`);
    
  } catch (error) {
    console.error('Error seeding database:', error);
  } finally {
    mongoose.connection.close();
    console.log('Database connection closed');
  }
}

seedAll();




