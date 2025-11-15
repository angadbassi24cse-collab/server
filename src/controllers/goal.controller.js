const goalService = require('../services/goal.service');
const asyncHandler = require('../middleware/asyncHandler');

const postGoal = asyncHandler(async (req, res) => {
  const userEmail = req.user.email;
  if (!userEmail) {
    const err = new Error('Authentication required: provide x-user-email header');
    err.status = 401;
    throw err;
  }
  const created = await goalService.createGoal(userEmail, req.body);
  res.status(201).json(created);
});

const getGoalsCurrentYear = asyncHandler(async (req, res) => {
  const userEmail = req.user.email;
  if (!userEmail) {
    const err = new Error('Authentication required: provide x-user-email header');
    err.status = 401;
    throw err;
  }
  const goals = await goalService.listGoalsForCurrentYear(userEmail, req.query);
  if (!goals || (Array.isArray(goals) && goals.length === 0)) {
    return res.status(404).json({ message: 'No data found' });
  }
  res.json(goals);
});

const deleteGoal = asyncHandler(async (req, res) => {
  const userEmail = req.user.email;
  if (!userEmail) {
    const err = new Error('Authentication required: provide x-user-email header');
    err.status = 401;
    throw err;
  }
  await goalService.deleteGoal(userEmail, req.params.id);
  res.status(204).send();
});

module.exports = { postGoal, getGoalsCurrentYear, deleteGoal };
