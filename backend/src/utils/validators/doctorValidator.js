const Joi = require('joi');

const workingHour = Joi.object({ day: Joi.string().required(), from: Joi.string().required(), to: Joi.string().required() });

exports.createDoctorSchema = Joi.object({
  name: Joi.string().required(),
  email: Joi.string().email({ tlds: { allow: false } }).optional().allow('', null),
  specialization: Joi.string().required(),
  profileImage: Joi.string().optional(),
  workingHours: Joi.array().items(workingHour).optional()
});

exports.updateDoctorSchema = Joi.object({
  name: Joi.string().optional(),
  email: Joi.string().email({ tlds: { allow: false } }).optional().allow('', null),
  specialization: Joi.string().optional(),
  profileImage: Joi.string().optional(),
  workingHours: Joi.array().items(workingHour).optional()
});
