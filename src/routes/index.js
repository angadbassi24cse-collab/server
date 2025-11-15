const express = require('express');
const userRoutes = require('./user.routes');
const readingRoutes = require('./reading.routes');
const exerciseRoutes = require('./exercise.routes');
const goalRoutes = require('./goal.routes');
const contactRoutes = require('./contact.routes');
const authRoutes = require('./auth.routes');

const router = express.Router();

router.use('/users', userRoutes);
router.use('/my-readings', readingRoutes);
router.use('/my-exercises', exerciseRoutes);
router.use('/my-goals', goalRoutes);
router.use('/contact-us', contactRoutes);
router.use('/auth', authRoutes);

module.exports = router;
