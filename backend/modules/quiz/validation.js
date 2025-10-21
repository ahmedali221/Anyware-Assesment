const Joi = require('joi');

const createQuizSchema = Joi.object({
  title: Joi.string().max(100).required(),
  description: Joi.string().max(500),
  course: Joi.string().required(),
  topics: Joi.array().items(Joi.string()),
  dueDate: Joi.date().required()
});

const updateQuizSchema = Joi.object({
  title: Joi.string().max(100),
  description: Joi.string().max(500),
  course: Joi.string(),
  topics: Joi.array().items(Joi.string()),
  dueDate: Joi.date()
});

module.exports = {
  createQuizSchema,
  updateQuizSchema
};
