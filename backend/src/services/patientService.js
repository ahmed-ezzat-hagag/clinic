const Patient = require('../models/Patient');

exports.createPatient = async (payload) => Patient.create(payload);
exports.getAllPatients = async () => Patient.find().sort({ createdAt: -1 });
exports.getPatientById = async (id) => Patient.findById(id);
exports.updatePatient = async (id, payload) => Patient.findByIdAndUpdate(id, payload, { new: true });
exports.deletePatient = async (id) => Patient.findByIdAndDelete(id);
