const express = require('express');
const router = express.Router();
const {
  createAnnouncement,
  getAllAnnouncements,
  getAnnouncementById,
  updateAnnouncement,
  deleteAnnouncement
} = require('./controller');
const { createAnnouncementSchema, updateAnnouncementSchema } = require('./validation');

const validateCreateAnnouncement = (req, res, next) => {
  const { error } = createAnnouncementSchema.validate(req.body);
  if (error) {
    return res.status(400).json({
      status: 'error',
      message: 'Validation error'
    });
  }
  next();
};

const validateUpdateAnnouncement = (req, res, next) => {
  const { error } = updateAnnouncementSchema.validate(req.body);
  if (error) {
    return res.status(400).json({
      status: 'error',
      message: 'Validation error'
    });
  }
  next();
};

router.post('/', validateCreateAnnouncement, createAnnouncement);
router.get('/', getAllAnnouncements);
router.get('/:id', getAnnouncementById);
router.put('/:id', validateUpdateAnnouncement, updateAnnouncement);
router.delete('/:id', deleteAnnouncement);

module.exports = router;
