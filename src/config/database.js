const mongoose = require('mongoose');
const config = require('./index');
const logger = require('../utils/logger');

async function connect() {
  try {
    await mongoose.connect(config.mongodbUri, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    logger.info('Connected to MongoDB');
  } catch (err) {
    logger.error('MongoDB connection error', err);
    throw err;
  }
}

async function disconnect() {
  try {
    await mongoose.disconnect();
    logger.info('Disconnected from MongoDB');
  } catch (err) {
    logger.warn('Error during MongoDB disconnect', err);
  }
}

module.exports = { connect, disconnect };
