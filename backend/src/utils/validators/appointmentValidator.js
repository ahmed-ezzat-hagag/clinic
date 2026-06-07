const Joi = require('joi');

exports.appointmentSchema = Joi.object({
  patient: Joi.string().required(),
  doctor: Joi.string().required(),
  appointmentDate: Joi.date().required(),
  reason: Joi.string().optional().allow('', null)
});

exports.updateAppointmentSchema = Joi.object({
  patient: Joi.string().optional(),
  doctor: Joi.string().optional(),
  appointmentDate: Joi.date().optional(),
  reason: Joi.string().optional().allow('', null),
  status: Joi.string().valid('pending', 'confirmed', 'completed', 'cancelled').optional(),
  notes: Joi.string().optional().allow('', null)
});
