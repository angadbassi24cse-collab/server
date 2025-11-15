const Joi = require('joi');

const createGoalSchema = Joi.object({
  name: Joi.string().min(1).max(256).required(),
  type: Joi.string().valid('weight loss', 'muscle gain', 'strength', 'endurance').required(),
  targetWeight: Joi.number().positive().optional(),
  currentWeight: Joi.number().positive().optional(),
  targetRepetitions: Joi.number().integer().min(0).optional(),
  unit: Joi.string().valid('lbs', 'kgs').optional(),
  targetDate: Joi.date().iso().optional(),
  targetDistance: Joi.number().min(0).optional(),
  targetMinutes: Joi.number().min(0).optional(),
  meta: Joi.object().optional(),
});

module.exports = { createGoalSchema };
