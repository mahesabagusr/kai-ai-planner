import Joi from 'joi';

export const createCityModel = Joi.object({
  name: Joi.string().min(2).max(100).required(),
});

export const updateCityModel = Joi.object({
  name: Joi.string().min(2).max(100).optional(),
});
