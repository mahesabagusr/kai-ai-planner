import Joi from 'joi';

export const createTripModel = Joi.object({
  name: Joi.string().min(2).max(150).required(),
  start_date: Joi.date().optional(),
  end_date: Joi.date().optional(),
  user_id: Joi.string().required(),
});

export const updateTripModel = Joi.object({
  name: Joi.string().min(2).max(150).optional(),
  start_date: Joi.date().optional(),
  end_date: Joi.date().optional(),
});

export const addTripDestinationModel = Joi.object({
  trip_id: Joi.string().required(),
  destination_id: Joi.string().required(),
  day_number: Joi.number().integer().min(1).optional(),
  visit_time: Joi.date().optional(),
  notes: Joi.string().allow('').optional(),
});

export const updateTripDestinationModel = Joi.object({
  trip_id: Joi.string().required(),
  destination_id: Joi.string().required(),
  day_number: Joi.number().integer().min(1).optional(),
  visit_time: Joi.date().optional(),
  notes: Joi.string().allow('').optional(),
});

export const addTripHotelModel = Joi.object({
  trip_id: Joi.string().required(),
  hotel_id: Joi.string().required(),
  check_in: Joi.date().required(),
  check_out: Joi.date().required(),
  room_count: Joi.number().integer().min(1).default(1),
  total_price: Joi.number().positive().required(),
});

export const removeTripHotelModel = Joi.object({
  trip_id: Joi.string().required(),
  hotel_id: Joi.string().required(),
  check_in: Joi.date().required(),
});
