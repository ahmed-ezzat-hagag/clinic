const mongoose = require('mongoose');

const workingHourSchema = new mongoose.Schema({
  day: { type: String, required: true },
  from: { type: String, required: true },
  to: { type: String, required: true }
});

const doctorSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, index: true },
    email: { type: String, required: false },
    specialization: { type: String, required: true, index: true },
    profileImage: { type: String },
    workingHours: [workingHourSchema]
  },
  { timestamps: true }
);

module.exports = mongoose.model('Doctor', doctorSchema);
