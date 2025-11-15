const Joi = require('joi');

const createContactSchema = Joi.object({
  firstName: Joi.string().min(1).max(128).required(),
  lastName: Joi.string().min(1).max(128).required(),
  email: Joi.string().email().required(),
  message: Joi.string().min(1).max(2000).required(),
  meta: Joi.object().optional(),
});

module.exports = { createContactSchema };
