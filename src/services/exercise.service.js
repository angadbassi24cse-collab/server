const exerciseRepo = require('../repositories/exercise.repository');
const userService = require('./user.service');

function normalizeDateToUTC(dateInput) {
  const d = dateInput ? new Date(dateInput) : new Date();
  d.setUTCHours(0, 0, 0, 0);
  return d;
}

async function createExercise(userEmail, payload) {
  // if date not provided, default to today
  const date = normalizeDateToUTC(payload.date);

  const toSave = {
    user: userEmail,
    date,
    name: payload.name,
    type: payload.type,
  };

  if (typeof payload.distance !== 'undefined') toSave.distance = payload.distance;
  if (payload.intensity) toSave.intensity = payload.intensity;
  if (typeof payload.duration !== 'undefined') toSave.duration = payload.duration;
  if (typeof payload.repetitions !== 'undefined') toSave.repetitions = payload.repetitions;
  if (typeof payload.sets !== 'undefined') toSave.sets = payload.sets;
  if (typeof payload.weight !== 'undefined') toSave.weight = payload.weight;
  if (payload.meta) toSave.meta = payload.meta;

  // Determine whether this is a create (no existing record for user+date+type)
  const existing = await exerciseRepo.findByUserAndDate(userEmail, date);
  const alreadyExists = Array.isArray(existing) && existing.some((e) => e.type === payload.type);

  // Upsert by user+date+type so there is at most one record for a given
  // exercise type on a date. If an exercise with the same user/date/type
  // exists, update it; otherwise create it.
  const result = await exerciseRepo.createOrUpdateExercise(userEmail, date, payload.type, toSave);
  return { doc: result, created: !alreadyExists };
}

async function listExercisesForDate(userEmail, dateInput) {
  const date = normalizeDateToUTC(dateInput);
  return exerciseRepo.findByUserAndDate(userEmail, date);
}

async function deleteExercise(userEmail, id) {
  const deleted = await exerciseRepo.deleteExercise(id, userEmail);
  if (!deleted) {
    const err = new Error('Exercise not found');
    err.status = 404;
    throw err;
  }
  return deleted;
}

module.exports = { createExercise, listExercisesForDate, deleteExercise };
module.exports.getStreaksForUser = async function getStreaksForUser(userEmail) {
  // ensure user exists and fetch id (per requirement)
  const found = await userService.findByEmailOrName(userEmail);
  if (!found) {
    const err = new Error('User not found');
    err.status = 404;
    throw err;
  }

  // fetch distinct dates (UTC midnight) where user posted exercises
  const dates = await exerciseRepo.getDistinctDatesForUser(userEmail);
  // convert to set of YYYY-MM-DD strings for quick lookup
  const toISODate = (d) => d.toISOString().slice(0, 10);
  const dateSet = new Set(dates.map(toISODate));

  const today = normalizeDateToUTC(new Date());
  const todayStr = toISODate(today);

  // compute current streak: count consecutive days from today backward
  let currentStreak = 0;
  let cursor = new Date(today);
  while (true) {
    const s = toISODate(cursor);
    if (dateSet.has(s)) {
      currentStreak += 1;
      cursor.setUTCDate(cursor.getUTCDate() - 1);
    } else {
      break;
    }
  }

  // compute longest streak across all dates
  let longestStreak = 0;
  if (dates.length > 0) {
    // dates are sorted ascending from repo
    let prev = dates[0];
    let running = 1;
    for (let i = 1; i < dates.length; i += 1) {
      const cur = dates[i];
      const diffMs = cur.getTime() - prev.getTime();
      const diffDays = Math.round(diffMs / (24 * 60 * 60 * 1000));
      if (diffDays === 1) {
        running += 1;
      } else if (diffDays === 0) {
        // same day duplicate; ignore
      } else {
        // streak broken
        if (running > longestStreak) longestStreak = running;
        running = 1;
      }
      prev = cur;
    }
    if (running > longestStreak) longestStreak = running;
  }

  return { userId: found._id, currentStreak, longestStreak };
};
