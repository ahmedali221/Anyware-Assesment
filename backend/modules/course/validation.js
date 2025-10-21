const Joi = require('joi');

const createCourseSchema = Joi.object({
  title: Joi.string().max(100).required(),
  assignedUser: Joi.string().required(),
  topics: Joi.array().items(Joi.string())
});

const updateCourseSchema = Joi.object({
  title: Joi.string().max(100),
  assignedUser: Joi.string(),
  topics: Joi.array().items(Joi.string())
});

module.exports = {
  createCourseSchema,
  updateCourseSchema
};
