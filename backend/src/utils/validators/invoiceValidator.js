const Joi = require('joi');

exports.invoiceSchema = Joi.object({
  appointment: Joi.string().required(),
  items: Joi.array().items(Joi.object({ description: Joi.string().required(), price: Joi.number().min(0).required() })).min(1).required(),
  dueDate: Joi.date().optional()
});
