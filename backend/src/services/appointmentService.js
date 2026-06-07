const Appointment = require('../models/Appointment');
const Patient = require('../models/Patient');
const Doctor = require('../models/Doctor');
const emailService = require('../utils/emailService');

exports.createAppointment = async ({ patient: patientId, doctor: doctorId, appointmentDate, reason, createdBy }) => {
  const patient = await Patient.findById(patientId);
  if (!patient) throw Object.assign(new Error('Patient not found'), { status: 404 });
  const doctor = await Doctor.findById(doctorId);
  if (!doctor) throw Object.assign(new Error('Doctor not found'), { status: 404 });
  const existing = await Appointment.findOne({ doctor: doctorId, appointmentDate });
  if (existing) throw Object.assign(new Error('Appointment slot already booked'), { status: 400 });
  const appointment = await Appointment.create({ patient: patientId, doctor: doctorId, appointmentDate, reason, createdBy });
  if (patient.email) {
    await emailService.sendEmail({
      to: patient.email,
      subject: 'Appointment Booked',
      text: `Your appointment with ${doctor.name} has been booked for ${new Date(appointmentDate).toLocaleString()}.`,
      html: `<p>Your appointment with <strong>${doctor.name}</strong> has been booked for <strong>${new Date(appointmentDate).toLocaleString()}</strong>.</p>`
    });
  }
  return appointment;
};

exports.getAppointments = async (filter = {}) => Appointment.find(filter).populate('patient doctor').sort({ appointmentDate: 1 });
exports.getAppointmentById = async (id) => Appointment.findById(id).populate('patient doctor');

exports.updateAppointment = async (id, payload) => {
  if (payload.appointmentDate && payload.doctor) {
    const exists = await Appointment.findOne({ _id: { $ne: id }, doctor: payload.doctor, appointmentDate: payload.appointmentDate });
    if (exists) throw Object.assign(new Error('Appointment slot already booked'), { status: 400 });
  }
  const appointment = await Appointment.findByIdAndUpdate(id, payload, { new: true });
  if (!appointment) throw Object.assign(new Error('Appointment not found'), { status: 404 });
  return appointment;
};

exports.cancelAppointment = async (id) => {
  const appointment = await Appointment.findById(id).populate('patient doctor');
  if (!appointment) throw Object.assign(new Error('Appointment not found'), { status: 404 });
  appointment.status = 'cancelled';
  await appointment.save();
  if (appointment.patient.email) {
    await emailService.sendEmail({
      to: appointment.patient.email,
      subject: 'Appointment Cancelled',
      text: `Your appointment with ${appointment.doctor.name} on ${new Date(appointment.appointmentDate).toLocaleString()} has been cancelled.`,
      html: `<p>Your appointment with <strong>${appointment.doctor.name}</strong> on <strong>${new Date(appointment.appointmentDate).toLocaleString()}</strong> has been cancelled.</p>`
    });
  }
  return appointment;
};
