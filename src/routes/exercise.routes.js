const express = require('express');
const controller = require('../controllers/exercise.controller');
const { validateBody } = require('../middleware/validate');
const { createExerciseSchema } = require('../validators/exercise.validator');
const auth = require('../middleware/auth');

const router = express.Router();

// protected routes - require logged-in user
router.use(auth);

// POST a single exercise (creates a new exercise entry for the user/day)
router.post('/', validateBody(createExerciseSchema), controller.postExercise);

// GET today's exercises for logged-in user
router.get('/today', controller.getTodayExercises);

// GET streaks (current streak from today backwards, and longest streak ever)
router.get('/streaks', controller.getStreaks);

// GET exercises by date (query param `date=YYYY-MM-DD`)
router.get('/by-date', controller.getExercisesByDate);

// DELETE an exercise by id
router.delete('/:id', controller.deleteExercise);

module.exports = router;
