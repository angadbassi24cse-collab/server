const mongoose = require('mongoose');

const goalSchema = new mongoose.Schema(
  {
  // use email address as the user identifier (string)
  user: { type: String, required: true, trim: true, lowercase: true },
    name: { type: String, required: true, trim: true },
  type: { type: String, enum: ['Weight Loss', 'Muscle Gain', 'Strength', 'Endurance'], required: true },
  targetWeight: { type: Number },
  currentWeight: { type: Number },
    targetRepetitions: { type: Number },
  unit: { type: String, enum: ['lbs', 'kg', 'miles', 'km'] },
    targetDate: { type: Date },
    targetDistance: { type: Number },
    targetMinutes: { type: Number },
    meta: { type: mongoose.Schema.Types.Mixed },
  },
  { timestamps: true }
);

goalSchema.index({ user: 1, createdAt: 1 });

const Goal = mongoose.model('Goal', goalSchema);

module.exports = Goal;
