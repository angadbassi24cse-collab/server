const goalRepo = require('../repositories/goal.repository');

async function createGoal(userEmail, payload) {
  // minimal validation is done at controller/validator layer; ensure user association
  const toSave = {
    user: userEmail,
    name: payload.name,
    type: payload.type,
  };

  if (typeof payload.targetWeight !== 'undefined') toSave.targetWeight = payload.targetWeight;
  // accept either `currentWeight` or `weight` from clients
  if (typeof payload.currentWeight !== 'undefined') {
    toSave.currentWeight = payload.currentValue;
  } else if (typeof payload.weight !== 'undefined') {
    toSave.currentWeight = payload.weight;
  }
  if (typeof payload.targetRepetitions !== 'undefined') toSave.targetRepetitions = payload.targetRepetitions;
  if (payload.unit) toSave.unit = payload.unit;
  if (payload.targetDate) toSave.targetDate = new Date(payload.targetDate);
  if (typeof payload.targetDistance !== 'undefined') toSave.targetDistance = payload.targetDistance;
  if (typeof payload.targetMinutes !== 'undefined') toSave.targetMinutes = payload.targetMinutes;
  if (payload.meta) toSave.meta = payload.meta;

  const created = await goalRepo.createGoal(toSave);
  return created;
}

async function listGoalsForCurrentYear(userEmail, query = {}) {
  const year = new Date().getUTCFullYear();
  const limit = Math.min(parseInt(query.limit, 10) || 100, 1000);
  const skip = parseInt(query.skip, 10) || 0;
  return goalRepo.findGoalsByUserAndYear(userEmail, year, { limit, skip });
}

async function deleteGoal(userId, id) {
  const deleted = await goalRepo.deleteGoal(id, userId);
  if (!deleted) {
    const err = new Error('Goal not found');
    err.status = 404;
    throw err;
  }
  return deleted;
}

module.exports = { createGoal, listGoalsForCurrentYear, deleteGoal };
