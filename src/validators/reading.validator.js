const Joi = require('joi');

const bloodPressureSchema = Joi.object({
  systolic: Joi.number().integer().min(0),
  diastolic: Joi.number().integer().min(0),
});

const createReadingSchema = Joi.object({
  date: Joi.date().iso().required(),
  bloodPressure: bloodPressureSchema.optional(),
  caloriesBurnt: Joi.number().min(0).optional(),
  weight: Joi.number().positive().optional(),
  meta: Joi.object().optional(),
}).or('bloodPressure', 'caloriesBurnt', 'weight');

module.exports = { createReadingSchema };
