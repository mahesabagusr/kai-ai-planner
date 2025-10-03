import Joi from 'joi';

export const createStationModel = Joi.object({
  name: Joi.string().min(2).max(150).required(),
  city_id: Joi.string().required(),
  latitude: Joi.number().required(),
  longitude: Joi.number().required(),
});

export const updateStationModel = Joi.object({
  name: Joi.string().min(2).max(150).optional(),
  city_id: Joi.string().optional(),
  latitude: Joi.number().optional(),
  longitude: Joi.number().optional(),
});
