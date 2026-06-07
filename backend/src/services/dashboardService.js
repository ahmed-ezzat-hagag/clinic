const Patient = require('../models/Patient');
const Doctor = require('../models/Doctor');
const Appointment = require('../models/Appointment');

exports.getStats = async () => {
  const totalPatients = await Patient.countDocuments();
  const totalDoctors = await Doctor.countDocuments();
  const totalAppointments = await Appointment.countDocuments();
  const today = new Date();
  const start = new Date(today.setHours(0, 0, 0, 0));
  const end = new Date(today.setHours(23, 59, 59, 999));
  const todaysAppointments = await Appointment.find({ appointmentDate: { $gte: start, $lte: end } }).populate('patient doctor');
  return { totalPatients, totalDoctors, totalAppointments, todaysAppointments };
};
