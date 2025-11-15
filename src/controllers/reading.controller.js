const readingService = require('../services/reading.service');
const userService = require('../services/user.service');
const logger = require('../utils/logger');
const asyncHandler = require('../middleware/asyncHandler');

const upsertReading = asyncHandler(async (req, res) => {
  // resolve user id: allow x-user-id, x-user-email or x-user-name
  let userId = req.user && req.user.id;
  if (!userId) {
    const identifier = (req.user && (req.user.email || req.user.name));
    if (identifier) {
      const found = await userService.findByEmailOrName(identifier);
      if (found && found._id) userId = found._id;
    }
  }
  if (!userId) {
    const err = new Error('Authentication required: provide x-user-id, x-user-email or x-user-name header');
    err.status = 401;
    throw err;
  }

  // payload comes from the request body. Support clients that send
  // top-level fields like `systolic`, `diastolic`, `calories`, `weight`
  // by mapping them into the expected structure.
  // If req.body is a string (malformed JSON or form-encoded), try to recover.
  //console.log('fetching raw body into bodyObj');
  let bodyObj = req.rawBody || {};
  // some clients wrap the real payload inside a `payload` field
  // e.g. { payload: '{"date":"...","systolic":"141"}' } or { payload: { ... } }
  //if (bodyObj && typeof bodyObj === 'string' && Object.prototype.hasOwnProperty.call(bodyObj, 'payload')) {
  if (bodyObj && typeof bodyObj === 'string') {
    let inner = bodyObj;//.payload;
    if (typeof inner === 'string') {
      const rawInner = inner.trim();

      try {
        bodyObj = JSON.parse(rawInner);
      } catch (errInner) {
        let sInner = rawInner.replace(/\.+$/g, '');
        sInner = sInner.replace(/,\s*([}\]])/g, '$1');
        try {
          bodyObj = JSON.parse(sInner);
        } catch (e) {
          bodyObj = {};
        }
      }
    } else if (typeof inner === 'object') {
      bodyObj = inner;
    }
  }
  const reading = await readingService.upsertReading(userId, bodyObj);

  res.json(reading);
});

const getReadingByDate = asyncHandler(async (req, res) => {
  const userId = req.user.id;
  const { date } = req.query;
  const reading = await readingService.getReadingForDate(userId, date);
  if (!reading) {
    return res.status(404).json({ message: 'No data found' });
  }
  res.json(reading);
});

const listReadings = asyncHandler(async (req, res) => {
  const userId = req.user.id;
  const readings = await readingService.listReadings(userId, req.query);
  res.json(readings);
});

module.exports = { upsertReading, getReadingByDate, listReadings };
