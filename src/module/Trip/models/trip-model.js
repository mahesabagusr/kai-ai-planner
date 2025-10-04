import Joi from 'joi';

export const saveAIItineraryModel = Joi.object({
  user_id: Joi.string().required().description('User ID who is saving the itinerary'),
  start_date: Joi.date().required().description('Trip start date'),
  end_date: Joi.date().optional().description('Trip end date'),
  recommendations: Joi.array().items(
    Joi.object({
      type: Joi.string().valid('place', 'transport', 'day_divider').required(),
      destination_id: Joi.string().when('type', {
        is: 'place',
        then: Joi.required(),
        otherwise: Joi.optional()
      }),
      day: Joi.number().integer().min(1).optional(),
      estimatedCost: Joi.number().min(0).optional(),
    }).unknown(true)
  ).min(1).required().description('AI recommendations array from the API response'),
  hotel_options: Joi.array().items(
    Joi.object({
      hotel_id: Joi.string().required(),
      pricePerNight: Joi.number().positive().required(),
    }).unknown(true)
  ).optional().description('Hotel options from AI response'),
  selected_hotel_ids: Joi.array().items(Joi.string()).optional().description('Hotel IDs selected by user'),
  check_in_date: Joi.date().optional().description('Hotel check-in date'),
  check_out_date: Joi.date().optional().description('Hotel check-out date'),
  room_count: Joi.number().integer().min(1).default(1).description('Number of rooms'),
  total_estimated_cost: Joi.number().min(0).optional().description('Total estimated cost per person'),
  budget: Joi.number().min(0).optional(),
  people_count: Joi.number().integer().min(1).default(1),
  reference_point: Joi.object({
    name: Joi.string(),
    type: Joi.string(),
    latitude: Joi.number(),
    longitude: Joi.number(),
  }).optional(),
  analysis: Joi.string().optional(),
  route_optimization: Joi.string().optional(),
});
