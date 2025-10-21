const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

app.use(cors({
  origin: '*',
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));
app.use(express.json());

mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/anyware_db')
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.error('MongoDB error:', err));

app.use('/api/auth', require('./modules/user/routes'));
app.use('/api/users', require('./modules/user/routes'));
app.use('/api/courses', require('./modules/course/routes'));
app.use('/api/topics', require('./modules/topic/routes'));
app.use('/api/quizzes', require('./modules/quiz/routes'));
app.use('/api/announcements', require('./modules/announcement/routes'));

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

module.exports = app;
