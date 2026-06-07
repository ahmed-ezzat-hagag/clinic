const MedicalRecord = require('../models/MedicalRecord');
const Appointment = require('../models/Appointment');
const Patient = require('../models/Patient');

exports.createRecord = async (payload) => {
  if (payload.appointment) {
    const appointment = await Appointment.findById(payload.appointment);
    if (!appointment) throw Object.assign(new Error('Appointment not found'), { status: 404 });
  }
  const patient = await Patient.findById(payload.patient);
  if (!patient) throw Object.assign(new Error('Patient not found'), { status: 404 });
  return MedicalRecord.create(payload);
};

exports.getRecords = async (filter = {}) => MedicalRecord.find(filter).populate('patient doctor appointment').sort({ createdAt: -1 });
exports.getRecordById = async (id) => MedicalRecord.findById(id).populate('patient doctor appointment');
exports.updateRecord = async (id, payload) => MedicalRecord.findByIdAndUpdate(id, payload, { new: true });
exports.deleteRecord = async (id) => MedicalRecord.findByIdAndDelete(id);
