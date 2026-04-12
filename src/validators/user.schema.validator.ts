import joi from 'joi';

const userSchema = joi.object({
  name: joi.string().min(3).max(30).required(),
  email: joi.string().email().required(),
  password: joi.string().min(6).required(),
}).options({ stripUnknown: true });

export { userSchema };
