const express = require('express');
const controller = require('../controllers/contact.controller');
const { validateBody } = require('../middleware/validate');
const { createContactSchema } = require('../validators/contact.validator');

const router = express.Router();

// Public endpoint to submit contact us form
router.post('/', validateBody(createContactSchema), controller.postContact);

module.exports = router;
