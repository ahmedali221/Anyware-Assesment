const Joi = require('joi');

const createTopicSchema = Joi.object({
  title: Joi.string().max(100).required(),
  course: Joi.string().required()
});

const updateTopicSchema = Joi.object({
  title: Joi.string().max(100)
});

module.exports = {
  createTopicSchema,
  updateTopicSchema
};
