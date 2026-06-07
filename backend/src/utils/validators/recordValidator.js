const Joi = require('joi');

exports.recordSchema = Joi.object({
  patient: Joi.string().required(),
  doctor: Joi.string().required(),
  appointment: Joi.string().optional().allow('', null),
  notes: Joi.string().required(),
  diagnosis: Joi.string().optional().allow('', null),
  prescriptions: Joi.array().items(Joi.string()).optional(),
  files: Joi.array().items(Joi.object({ filename: Joi.string(), url: Joi.string().uri(), mimeType: Joi.string() })).optional()
});
