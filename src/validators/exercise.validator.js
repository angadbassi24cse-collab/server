const Joi = require('joi');

const createExerciseSchema = Joi.object({
  date: Joi.date().iso().optional(),
  name: Joi.string().min(1).max(256).required(),
  type: Joi.string().valid('cardio', 'strength', 'endurance', 'HIIT').required(),
  distance: Joi.number().min(0).optional(),
  intensity: Joi.string().valid('Low', 'Moderate', 'High').optional(),
  duration: Joi.number().min(0).optional(),
  repetitions: Joi.number().integer().min(0).optional(),
  sets: Joi.number().integer().min(0).optional(),
  weight: Joi.number().min(0).optional(),
  meta: Joi.object().optional(),
});

module.exports = { createExerciseSchema };
