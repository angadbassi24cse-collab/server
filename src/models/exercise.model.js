const mongoose = require('mongoose');

const exerciseSchema = new mongoose.Schema(
  {
  // use email address as the user identifier (string) per requirements
  user: { type: String, required: true, trim: true, lowercase: true },
    date: { type: Date, required: true },
    name: { type: String, required: true, trim: true },
    type: { type: String, enum: ['cardio', 'strength', 'endurance', 'HIIT'], required: true },
    distance: { type: Number },
    intensity: { type: String, enum: ['Low', 'Moderate', 'High'] },
    duration: { type: Number },
    repetitions: { type: Number },
    sets: { type: Number },
    weight: { type: Number },
    meta: { type: mongoose.Schema.Types.Mixed },
  },
  { timestamps: true }
);

// index uniqueness per user+date is not required since many exercises per day allowed
// ensure uniqueness per user+date+type so a user can have at most one record
// for a given exercise type on a given date
exerciseSchema.index({ user: 1, date: 1, type: 1 }, { unique: true });

const Exercise = mongoose.model('Exercise', exerciseSchema);

module.exports = Exercise;
