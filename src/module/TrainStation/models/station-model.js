import Joi from 'joi';

export const createStationModel = Joi.object({
  name: Joi.string().min(2).max(150).required(),
  city: Joi.string().required(),
  latitude: Joi.number().required(),
  longitude: Joi.number().required(),
});

export const updateStationModel = Joi.object({
  name: Joi.string().min(2).max(150).optional(),
  city: Joi.string().optional(),
  latitude: Joi.number().optional(),
  longitude: Joi.number().optional(),
});

export const createDistanceModel = Joi.object({
  station_id: Joi.string().required(),
  distance: Joi.number().positive().required(),
});
