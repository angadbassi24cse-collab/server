const exerciseService = require('../services/exercise.service');
const asyncHandler = require('../middleware/asyncHandler');

const postExercise = asyncHandler(async (req, res) => {
  const userEmail = req.user.email;
  if (!userEmail) {
    const err = new Error('Authentication required: provide x-user-email header');
    err.status = 401;
    throw err;
  }
  const { doc, created } = await exerciseService.createExercise(userEmail, req.body);
  res.status(created ? 201 : 200).json(doc);
});

const getTodayExercises = asyncHandler(async (req, res) => {
  const userEmail = req.user.email;
  if (!userEmail) {
    const err = new Error('Authentication required: provide x-user-email header');
    err.status = 401;
    throw err;
  }
  const exercises = await exerciseService.listExercisesForDate(userEmail);
  res.json(exercises);
});

const getExercisesByDate = asyncHandler(async (req, res) => {
  const userEmail = req.user.email;
  if (!userEmail) {
    const err = new Error('Authentication required: provide x-user-email header');
    err.status = 401;
    throw err;
  }
  const { date } = req.query;
  const exercises = await exerciseService.listExercisesForDate(userEmail, date);
  res.json(exercises);
});

const deleteExercise = asyncHandler(async (req, res) => {
  const userEmail = req.user.email;
  if (!userEmail) {
    const err = new Error('Authentication required: provide x-user-email header');
    err.status = 401;
    throw err;
  }
  await exerciseService.deleteExercise(userEmail, req.params.id);
  res.status(204).send();
});

const getStreaks = asyncHandler(async (req, res) => {
  const userEmail = req.user.email;
  if (!userEmail) {
    const err = new Error('Authentication required: provide x-user-email header');
    err.status = 401;
    throw err;
  }
  const result = await exerciseService.getStreaksForUser(userEmail);
  res.json(result);
});

module.exports = { postExercise, getTodayExercises, getExercisesByDate, deleteExercise, getStreaks };
