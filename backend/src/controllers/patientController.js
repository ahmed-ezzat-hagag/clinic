const asyncHandler = require('../middleware/asyncHandler');
const patientService = require('../services/patientService');

exports.createPatient = asyncHandler(async (req, res) => {
  const patient = await patientService.createPatient(req.body);
  res.status(201).json(patient);
});

exports.getPatients = asyncHandler(async (req, res) => {
  const patients = await patientService.getAllPatients();
  res.json(patients);
});

exports.getPatientById = asyncHandler(async (req, res) => {
  const patient = await patientService.getPatientById(req.params.id);
  if (!patient) return res.status(404).json({ error: true, message: 'Patient not found' });
  res.json(patient);
});

exports.updatePatient = asyncHandler(async (req, res) => {
  const patient = await patientService.updatePatient(req.params.id, req.body);
  res.json(patient);
});

exports.deletePatient = asyncHandler(async (req, res) => {
  await patientService.deletePatient(req.params.id);
  res.status(204).end();
});
