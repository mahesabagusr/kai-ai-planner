import Joi from 'joi';

export const createDestinationModel = Joi.object({
  name: Joi.string().min(2).max(150).required(),
  description: Joi.string().required(),
  address: Joi.string().required(),
  latitude: Joi.number().required(),
  longitude: Joi.number().required(),
  rating: Joi.number().min(0).max(5).optional(),
  image_url: Joi.string().uri().optional(),
  transport_available: Joi.boolean().required(),
  distance_id: Joi.string().required(),
  city_id: Joi.string().required(),
  category: Joi.string().valid('LANDMARK', 'RESTAURANT', 'SHOPPING', 'ENTERTAINMENT', 'NATURE', 'HISTORICAL').required(),
  opening_hour: Joi.object({
    open: Joi.string().optional(),
    close: Joi.string().optional(),
  }).optional(),
});

export const updateDestinationModel = Joi.object({
  name: Joi.string().min(2).max(150).optional(),
  description: Joi.string().optional(),
  address: Joi.string().optional(),
  latitude: Joi.number().optional(),
  longitude: Joi.number().optional(),
  rating: Joi.number().min(0).max(5).optional(),
  image_url: Joi.string().uri().optional(),
  transport_available: Joi.boolean().optional(),
  distance_id: Joi.string().optional(),
  city_id: Joi.string().optional(),
  category: Joi.string().valid('LANDMARK', 'RESTAURANT', 'SHOPPING', 'ENTERTAINMENT', 'NATURE', 'HISTORICAL').optional(),
  opening_hour: Joi.object({
    open: Joi.string().optional(),
    close: Joi.string().optional(),
  }).optional(),
});
