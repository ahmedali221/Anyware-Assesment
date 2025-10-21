const mongoose = require('mongoose');
require('dotenv').config();

// Import User model
const User = require('./modules/user/model');

// Connect to MongoDB
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/anyware_db')
  .then(() => console.log('MongoDB connected for user seeding'))
  .catch(err => console.error('MongoDB connection error:', err));

// Sample users data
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

async function seedUsers() {
  try {
    console.log('Starting user seeding...');

    // Clear existing users
    await User.deleteMany({});
    console.log('Cleared existing users');

    // Create users
    for (const userData of usersData) {
      const user = new User(userData);
      await user.save();
      console.log(`Created user: ${user.name} (${user.email}) - Role: ${user.role}`);
    }

    console.log('User seeding completed successfully!');
    console.log(`Created ${usersData.length} users`);
    
  } catch (error) {
    console.error('Error seeding users:', error);
  } finally {
    mongoose.connection.close();
    console.log('Database connection closed');
  }
}

// Run the seed function
seedUsers();



