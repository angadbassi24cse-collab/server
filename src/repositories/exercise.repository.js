const Exercise = require('../models/exercise.model');

async function createExercise(data) {
  const e = new Exercise(data);
  return e.save();
}

async function createOrUpdateExercise(userEmail, date, type, data) {
  const filter = { user: userEmail, date, type };
  // use findOneAndUpdate with upsert to create or update atomically
  const updated = await Exercise.findOneAndUpdate(filter, data, {
    new: true,
    upsert: true,
    setDefaultsOnInsert: true,
  }).lean();
  return updated;
}

async function findByUserAndDate(userEmail, date) {
  return Exercise.find({ user: userEmail, date }).sort({ createdAt: 1 }).lean();
}

async function getDistinctDatesForUser(userEmail) {
  // return array of UTC date-only values (Date objects at 00:00:00Z)
  const pipeline = [
    { $match: { user: userEmail } },
    // convert date to YYYY-MM-DD string in UTC
    { $project: { dateStr: { $dateToString: { format: '%Y-%m-%d', date: '$date', timezone: 'UTC' } } } },
    { $group: { _id: '$dateStr' } },
    { $sort: { _id: 1 } },
  ];

  const res = await Exercise.aggregate(pipeline).allowDiskUse(true);
  // convert back to Date objects at UTC midnight
  return res.map((r) => new Date(r._id + 'T00:00:00Z'));
}

async function findByUser(userEmail, { limit = 100, skip = 0 } = {}) {
  return Exercise.find({ user: userEmail }).sort({ date: -1 }).limit(limit).skip(skip).lean();
}

async function deleteExercise(id, userEmail) {
  // only delete if the exercise belongs to the user (identified by email)
  return Exercise.findOneAndDelete({ _id: id, user: userEmail }).lean();
}

module.exports = { createExercise, createOrUpdateExercise, findByUserAndDate, getDistinctDatesForUser, findByUser, deleteExercise };
