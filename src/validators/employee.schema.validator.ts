import joi from 'joi';

const employeeSchema = joi.object({
  name: joi.string().min(3).max(80).required(),
  role: joi.string().min(2).max(80).required(),
  cpf: joi.string().pattern(/^\d{11}$/).required(),
  phone: joi.string().min(8).max(20).optional(),
  salary: joi.number().min(0).optional(),
  hireDate: joi.date().iso().required(),
  isActive: joi.boolean().optional(),
}).options({ stripUnknown: true });

export { employeeSchema };
