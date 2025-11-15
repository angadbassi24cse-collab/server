const Goal = require('../models/goal.model');

async function createGoal(data) {
  const g = new Goal(data);
  return g.save();
}

async function findGoalsByUserAndYear(userEmail, year, { limit = 100, skip = 0 } = {}) {
  const start = new Date(Date.UTC(year, 0, 1, 0, 0, 0, 0));
  const end = new Date(Date.UTC(year + 1, 0, 1, 0, 0, 0, 0));
  return Goal.find({ user: userEmail, createdAt: { $gte: start, $lt: end } })
    .sort({ createdAt: -1 })
    .limit(limit)
    .skip(skip)
    .lean();
}

async function deleteGoal(id, userEmail) {
  return Goal.findOneAndDelete({ _id: id, user: userEmail }).lean();
}

module.exports = { createGoal, findGoalsByUserAndYear, deleteGoal };
