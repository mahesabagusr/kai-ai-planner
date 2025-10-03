import Joi from 'joi';

export const createDestinationModel = Joi.object({
  name: Joi.string().min(2).max(150).required(),
  description: Joi.string().required(),
  address: Joi.string().required(),
  latitude: Joi.number().required(),
  longitude: Joi.number().required(),
  rating: Joi.number().min(0).max(5).optional(),
  image_url: Joi.string().uri().optional(),
  city_id: Joi.string().required(),
  category: Joi.string().valid('LANDMARK', 'RESTAURANT', 'SHOPPING', 'ENTERTAINMENT', 'NATURE', 'HISTORICAL').required(),
  opening_hour: Joi.object({
    open: Joi.string().optional(),
    close: Joi.string().optional(),
  }).optional(),
  transport_available: Joi.object({
    krl: Joi.boolean().required(),
    mrt: Joi.boolean().required(),
    lrt: Joi.boolean().required(),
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
  city_id: Joi.string().optional(),
  category: Joi.string().valid('LANDMARK', 'RESTAURANT', 'SHOPPING', 'ENTERTAINMENT', 'NATURE', 'HISTORICAL').optional(),
  opening_hour: Joi.object({
    open: Joi.string().optional(),
    close: Joi.string().optional(),
  }).optional(),
  transport_available: Joi.object({
    krl: Joi.boolean().optional(),
    mrt: Joi.boolean().optional(),
    lrt: Joi.boolean().optional(),
  }).optional(),
});
