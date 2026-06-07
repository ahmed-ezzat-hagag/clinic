const mongoose = require('mongoose');

const fileSchema = new mongoose.Schema({
  filename: String,
  url: String,
  mimeType: String
});

const recordSchema = new mongoose.Schema(
  {
    patient: { type: mongoose.Schema.Types.ObjectId, ref: 'Patient', required: true, index: true },
    doctor: { type: mongoose.Schema.Types.ObjectId, ref: 'Doctor', required: true, index: true },
    appointment: { type: mongoose.Schema.Types.ObjectId, ref: 'Appointment' },
    notes: { type: String, required: true },
    diagnosis: { type: String },
    prescriptions: [{ type: String }],
    files: [fileSchema]
  },
  { timestamps: true }
);

module.exports = mongoose.model('MedicalRecord', recordSchema);
