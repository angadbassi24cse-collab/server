const readingRepo = require('../repositories/reading.repository');

function normalizeDateToUTC(dateInput) {
  const d = new Date(dateInput);
  // normalize to UTC midnight (so date uniqueness is by day)
  d.setUTCHours(0, 0, 0, 0);
  return d;
}

async function upsertReading(userId, payload) {
  if (!payload || !payload.date) {
    const err = new Error('Field "date" is required');
    err.status = 400;
    throw err;
  }

  const date = normalizeDateToUTC(payload.date);

  // pick allowed fields to store
  const toSave = {};
  if (payload.systolic) toSave.systolic = payload.systolic;
  if (typeof payload.diastolic !== 'undefined') toSave.diastolic = payload.diastolic;

  if (typeof payload.calories !== 'undefined') toSave.calories = payload.calories;
  if (typeof payload.weight !== 'undefined') toSave.weight = payload.weight;
  //if (payload.meta) toSave.meta = payload.meta;

  if (Object.keys(toSave).length === 0) {
    const err = new Error('At least one reading field (bloodPressure, caloriesBurnt, weight) must be provided');
    err.status = 400;
    throw err;
  }

  // include date and user in the payload
  toSave.date = date;
  toSave.user = userId;

  const reading = await readingRepo.createOrUpdateReading(userId, date, toSave);
  return reading;
}

async function getReadingForDate(userId, dateInput) {
  const date = normalizeDateToUTC(dateInput);
  const r = await readingRepo.findByUserAndDate(userId, date);
  if (!r) {
    const err = new Error('Reading not found for the given date');
    err.status = 404;
    throw err;
  }
  return r;
}

async function listReadings(userId, query = {}) {
  const limit = Math.min(parseInt(query.limit, 10) || 100, 1000);
  const skip = parseInt(query.skip, 10) || 0;
  return readingRepo.findByUser(userId, { limit, skip });
}

module.exports = { upsertReading, getReadingForDate, listReadings };
