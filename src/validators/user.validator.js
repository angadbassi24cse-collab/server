const Joi = require('joi');

const createUserSchema = Joi.object({
  name: Joi.string().min(1).max(256).required(),
  email: Joi.string().email().required(),
  meta: Joi.object().optional(),
});

const updateUserSchema = Joi.object({
  name: Joi.string().min(1).max(256).optional(),
  email: Joi.string().email().optional(),
  meta: Joi.object().optional(),
}).min(1);

module.exports = { createUserSchema, updateUserSchema };
