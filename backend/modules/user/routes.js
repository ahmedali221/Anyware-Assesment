const express = require('express');
const router = express.Router();
const {
  register,
  login,
  logout,
  authenticate,
  autoLogin,
  getCurrentUser
} = require('./controller');

const {
  validateRegister,
  validateLogin
} = require('./validation');

router.post('/register', validateRegister, register);
router.post('/login', validateLogin, login);
router.post('/auto-login', autoLogin);

router.use(authenticate);

router.post('/logout', logout);
router.get('/me', getCurrentUser);

module.exports = router;
