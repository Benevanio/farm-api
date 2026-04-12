import joi from 'joi';

const animalSchema = joi.object({
  tagId: joi.string().min(2).max(30).required(),
  name: joi.string().min(2).max(80).optional(),
  species: joi.string().valid('bovino', 'suino', 'ovino', 'caprino', 'equino', 'aves', 'outro').required(),
  sex: joi.string().valid('M', 'F').required(),
  birthDate: joi.date().iso().required(),
  weightKg: joi.number().min(0).required(),
  status: joi.string().valid('ativo', 'tratamento', 'vendido', 'morto').optional(),
  pasture: joi.string().min(2).max(80).optional(),
  notes: joi.string().max(500).optional(),
}).options({ stripUnknown: true });

export { animalSchema };
