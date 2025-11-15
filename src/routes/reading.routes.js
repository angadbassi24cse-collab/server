const express = require('express');
const controller = require('../controllers/reading.controller');
const { validateBody } = require('../middleware/validate');
const { createReadingSchema } = require('../validators/reading.validator');
const auth = require('../middleware/auth');

const router = express.Router();

// require auth for all reading endpoints
router.use(auth);

// upsert reading for a date (create or update existing for the user+date)
router.post('/', validateBody(createReadingSchema), controller.upsertReading);

// get reading for a date (query param `date=YYYY-MM-DD`)
router.get('/by-date', controller.getReadingByDate);

// list readings for logged-in user with optional pagination
router.get('/', controller.listReadings);

module.exports = router;
