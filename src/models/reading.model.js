const mongoose = require('mongoose');

const bloodPressureSchema = new mongoose.Schema(
  {
    systolic: { type: Number },
    diastolic: { type: Number },
  },
  { _id: false }
);

const readingSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    date: { type: Date, required: true },
    systolic: { type: Number },
    diastolic: { type: Number },
    calories: { type: Number },
    weight: { type: Number },
    meta: { type: mongoose.Schema.Types.Mixed },
  },
  { timestamps: true }
);

// ensure uniqueness per user+date (date normalized to midnight by service)
readingSchema.index({ user: 1, date: 1 }, { unique: true });

const Reading = mongoose.model('Reading', readingSchema);

module.exports = Reading;
