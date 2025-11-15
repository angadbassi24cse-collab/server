const Reading = require('../models/reading.model');

async function createOrUpdateReading(userId, date, payload) {
  // date is expected to be normalized (start of day UTC)
  const filter = { user: userId, date };
  const update = { $set: payload };
  const opts = { new: true, upsert: true, setDefaultsOnInsert: true };
  return Reading.findOneAndUpdate(filter, update, opts).lean();
}

async function findByUserAndDate(userId, date) {
  return Reading.findOne({ user: userId, date }).lean();
}

async function findByUser(userId, { limit = 100, skip = 0 } = {}) {
  return Reading.find({ user: userId }).sort({ date: -1 }).limit(limit).skip(skip).lean();
}

async function findById(id) {
  return Reading.findById(id).lean();
}

module.exports = { createOrUpdateReading, findByUserAndDate, findByUser, findById };
