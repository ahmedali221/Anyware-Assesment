const jwt = require('jsonwebtoken');
const User = require('./model');

const generateToken = (userId) => {
  return jwt.sign({ userId }, process.env.JWT_SECRET || 'fallback-secret', {
    expiresIn: '7d'
  });
};

const authenticate = async (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];
    
    if (!token) {
      return res.status(401).json({ status: 'error', message: 'No token provided' });
    }
    
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'fallback-secret');
    const user = await User.findById(decoded.userId).select('-password');
    
    if (!user) {
      return res.status(401).json({ status: 'error', message: 'Invalid token' });
    }
    
    req.user = user;
    next();
  } catch (error) {
    res.status(401).json({ status: 'error', message: 'Invalid token' });
  }
};

const register = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;
    
    if (await User.findOne({ email })) {
      return res.status(400).json({ status: 'error', message: 'User already exists' });
    }
    
    const user = await User.create({ name, email, password, role: role || 'student' });
    const token = generateToken(user._id);
    
    res.status(201).json({
      status: 'success',
      message: 'User registered successfully',
      data: { 
        user: {
          _id: user._id,
          name: user.name,
          email: user.email,
          role: user.role
        }, 
        token 
      }
    });
  } catch (error) {
    res.status(500).json({ status: 'error', message: 'Registration failed' });
  }
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email }).select('+password');
    
    if (!user || !(await user.comparePassword(password))) {
      return res.status(401).json({ status: 'error', message: 'Invalid credentials' });
    }
    
    const token = generateToken(user._id);
    
    res.status(200).json({
      status: 'success',
      message: 'Login successful',
      data: { 
        user: {
          _id: user._id,
          name: user.name,
          email: user.email,
          role: user.role
        }, 
        token 
      }
    });
  } catch (error) {
    res.status(500).json({ status: 'error', message: 'Login failed' });
  }
};

const logout = async (req, res) => {
  res.status(200).json({ status: 'success', message: 'Logged out successfully' });
};

const autoLogin = async (req, res) => {
  try {
    const user = await User.findOne().sort({ createdAt: 1 });
    
    if (!user) {
      return res.status(404).json({ status: 'error', message: 'No users found' });
    }
    
    const token = generateToken(user._id);
    
    res.status(200).json({
      status: 'success',
      message: 'Auto-login successful',
      data: { 
        user: {
          _id: user._id,
          name: user.name,
          email: user.email,
          role: user.role
        }, 
        token 
      }
    });
  } catch (error) {
    res.status(500).json({ status: 'error', message: 'Auto-login failed' });
  }
};

const getCurrentUser = async (req, res) => {
  try {
    const user = req.user;
    res.status(200).json({
      status: 'success',
      data: { 
        user: {
          _id: user._id,
          name: user.name,
          email: user.email,
          role: user.role
        }
      }
    });
  } catch (error) {
    res.status(500).json({ status: 'error', message: 'Failed to get user' });
  }
};

module.exports = {
  register,
  login,
  logout,
  authenticate,
  generateToken,
  autoLogin,
  getCurrentUser
};
