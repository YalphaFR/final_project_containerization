const Joi = require('joi');

const taskSchema = Joi.object({
  title: Joi.string().min(3).required(),
  assigned_to: Joi.string().optional(),
  due_date: Joi.date().optional()
});

module.exports = taskSchema;