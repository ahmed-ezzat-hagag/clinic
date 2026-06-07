const Invoice = require('../models/Invoice');
const Appointment = require('../models/Appointment');
const Patient = require('../models/Patient');
const Doctor = require('../models/Doctor');

exports.createInvoice = async ({ appointment: appointmentId, items, dueDate }) => {
  const appointment = await Appointment.findById(appointmentId);
  if (!appointment) throw Object.assign(new Error('Appointment not found'), { status: 404 });
  const patient = await Patient.findById(appointment.patient);
  const doctor = await Doctor.findById(appointment.doctor);
  const total = items.reduce((sum, item) => sum + item.price, 0);
  return Invoice.create({ appointment: appointmentId, patient: patient._id, doctor: doctor._id, items, total, dueDate });
};

exports.getInvoices = async (filter = {}) => Invoice.find(filter).populate('patient doctor appointment').sort({ createdAt: -1 });
exports.getInvoiceById = async (id) => Invoice.findById(id).populate('patient doctor appointment');
exports.updateInvoice = async (id, payload) => Invoice.findByIdAndUpdate(id, payload, { new: true });
exports.payInvoice = async (id) => {
  const invoice = await Invoice.findById(id);
  if (!invoice) throw Object.assign(new Error('Invoice not found'), { status: 404 });
  invoice.status = 'paid';
  await invoice.save();
  return invoice;
};
