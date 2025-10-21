const Joi = require('joi');

const createAnnouncementSchema = Joi.object({
  title: Joi.string().min(3).max(100).required(),
  content: Joi.string().min(10).max(2000).required(),
  targetAudience: Joi.string().valid('all', 'teachers', 'students').required(),
  publisher: Joi.string().required()
});

const updateAnnouncementSchema = Joi.object({
  title: Joi.string().min(3).max(100),
  content: Joi.string().min(10).max(2000),
  targetAudience: Joi.string().valid('all', 'teachers', 'students'),
  publisher: Joi.string()
}).min(1);

module.exports = {
  createAnnouncementSchema,
  updateAnnouncementSchema
};
