const express = require('express');
const router = express.Router();
const {
  createTopic,
  getAllTopics,
} = require('./controller');
router.post('/', createTopic);
router.get('/', getAllTopics);

module.exports = router;
