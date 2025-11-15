const express = require('express');
const controller = require('../controllers/goal.controller');
const { validateBody } = require('../middleware/validate');
const { createGoalSchema } = require('../validators/goal.validator');
const auth = require('../middleware/auth');

const router = express.Router();

router.use(auth);

// create a new goal for logged-in user
router.post('/', validateBody(createGoalSchema), controller.postGoal);

// get all goals created by the user in the current year
router.get('/current-year', controller.getGoalsCurrentYear);

// DELETE a goal by id
router.delete('/:id', controller.deleteGoal);

module.exports = router;
