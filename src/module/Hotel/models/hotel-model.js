import Joi from 'joi';

const ratingValues = ['ONE_STAR', 'TWO_STAR', 'THREE_STAR', 'FOUR_STAR', 'FIVE_STAR'];

export const createHotelModel = Joi.object({
  name: Joi.string().min(2).max(150).required(),
  description: Joi.string().required(),
  address: Joi.string().required(),
  latitude: Joi.number().required(),
  longitude: Joi.number().required(),
  rating: Joi.string().valid(...ratingValues).required(),
  price: Joi.number().integer().min(0).required(),
  image_url: Joi.string().uri().optional(),
  amenities: Joi.array().items(Joi.string()).default([]),
  phone_number: Joi.string().optional(),
  email: Joi.string().email().optional(),
  city_id: Joi.string().required(),
});

export const updateHotelModel = Joi.object({
  name: Joi.string().min(2).max(150).optional(),
  description: Joi.string().optional(),
  address: Joi.string().optional(),
  latitude: Joi.number().optional(),
  longitude: Joi.number().optional(),
  rating: Joi.string().valid(...ratingValues).optional(),
  price: Joi.number().integer().min(0).optional(),
  image_url: Joi.string().uri().optional(),
  amenities: Joi.array().items(Joi.string()).optional(),
  phone_number: Joi.string().optional(),
  email: Joi.string().email().optional(),
  city_id: Joi.string().optional(),
});
