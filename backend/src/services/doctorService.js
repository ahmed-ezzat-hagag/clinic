const Doctor = require('../models/Doctor');

exports.createDoctor = async (payload) => {
  const doc = new Doctor(payload);
  return doc.save();
};

exports.getAllDoctors = async () => Doctor.find().sort({ createdAt: -1 });

exports.getDoctorById = async (id) => Doctor.findById(id);

exports.updateDoctor = async (id, payload) => {
  const doc = await Doctor.findByIdAndUpdate(id, payload, { new: true });
  return doc;
};

exports.deleteDoctor = async (id) => Doctor.findByIdAndDelete(id);
