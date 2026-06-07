const asyncHandler = require('../middleware/asyncHandler');
const doctorService = require('../services/doctorService');

exports.createDoctor = asyncHandler(async (req, res) => {
  const doctor = await doctorService.createDoctor(req.body);
  res.status(201).json(doctor);
});

exports.getDoctors = asyncHandler(async (req, res) => {
  const doctors = await doctorService.getAllDoctors();
  res.json(doctors);
});

exports.getDoctorById = asyncHandler(async (req, res) => {
  const doc = await doctorService.getDoctorById(req.params.id);
  if (!doc) return res.status(404).json({ error: true, message: 'Doctor not found' });
  res.json(doc);
});

exports.updateDoctor = asyncHandler(async (req, res) => {
  const updated = await doctorService.updateDoctor(req.params.id, req.body);
  res.json(updated);
});

exports.deleteDoctor = asyncHandler(async (req, res) => {
  await doctorService.deleteDoctor(req.params.id);
  res.status(204).end();
});
