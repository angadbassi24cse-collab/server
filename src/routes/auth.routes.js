const express = require('express');
const controller = require('../controllers/auth.controller');
const { validateBody } = require('../middleware/validate');
const { signupSchema, signinSchema } = require('../validators/auth.validator');

const router = express.Router();

router.post('/signup', validateBody(signupSchema), controller.signup);
router.post('/signin', validateBody(signinSchema), controller.signin);

module.exports = router;
