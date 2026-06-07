const Joi = require('joi');

exports.patientSchema = Joi.object({
  name: Joi.string().required(),
  email: Joi.string().email({ tlds: { allow: false } }).required(),
  phone: Joi.string().required(),
  gender: Joi.string().valid('male', 'female', 'other').required(),
  dob: Joi.date().optional(),
  address: Joi.string().optional().allow('', null),
  emergencyContact: Joi.object({ name: Joi.string().optional(), phone: Joi.string().optional(), relation: Joi.string().optional() }).optional(),
  medicalHistory: Joi.array().items(Joi.object({ condition: Joi.string().required(), notes: Joi.string().optional(), diagnosedOn: Joi.date().optional() })).optional()
});

exports.updatePatientSchema = Joi.object({
  name: Joi.string().optional(),
  email: Joi.string().email({ tlds: { allow: false } }).optional(),
  phone: Joi.string().optional(),
  gender: Joi.string().valid('male', 'female', 'other').optional(),
  dob: Joi.date().optional(),
  address: Joi.string().optional().allow('', null),
  emergencyContact: Joi.object({ name: Joi.string().optional(), phone: Joi.string().optional(), relation: Joi.string().optional() }).optional(),
  medicalHistory: Joi.array().items(Joi.object({ condition: Joi.string().required(), notes: Joi.string().optional(), diagnosedOn: Joi.date().optional() })).optional()
});
