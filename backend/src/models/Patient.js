const mongoose = require('mongoose');

const medicalHistorySchema = new mongoose.Schema({
  condition: String,
  notes: String,
  diagnosedOn: Date
});

const patientSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, index: true },
    email: { type: String, required: true, unique: true, index: true },
    phone: { type: String, required: true },
    gender: { type: String, enum: ['male', 'female', 'other'], default: 'other' },
    dob: { type: Date },
    address: { type: String },
    emergencyContact: {
      name: String,
      phone: String,
      relation: String
    },
    medicalHistory: [medicalHistorySchema]
  },
  { timestamps: true }
);

module.exports = mongoose.model('Patient', patientSchema);
