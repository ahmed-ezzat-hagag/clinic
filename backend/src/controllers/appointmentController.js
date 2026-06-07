const asyncHandler = require('../middleware/asyncHandler');
const appointmentService = require('../services/appointmentService');

exports.createAppointment = asyncHandler(async (req, res) => {
  const data = { ...req.body, createdBy: req.user._id };
  const appointment = await appointmentService.createAppointment(data);
  res.status(201).json(appointment);
});

exports.getAppointments = asyncHandler(async (req, res) => {
  const filter = {};
  if (req.query.doctor) filter.doctor = req.query.doctor;
  if (req.query.patient) filter.patient = req.query.patient;
  if (req.query.status) filter.status = req.query.status;
  const appointments = await appointmentService.getAppointments(filter);
  res.json(appointments);
});

exports.getAppointmentById = asyncHandler(async (req, res) => {
  const appointment = await appointmentService.getAppointmentById(req.params.id);
  if (!appointment) return res.status(404).json({ error: true, message: 'Appointment not found' });
  res.json(appointment);
});

exports.updateAppointment = asyncHandler(async (req, res) => {
  const appointment = await appointmentService.updateAppointment(req.params.id, req.body);
  res.json(appointment);
});

exports.cancelAppointment = asyncHandler(async (req, res) => {
  const appointment = await appointmentService.cancelAppointment(req.params.id);
  res.json(appointment);
});
