import Joi from "joi";


export const aiRecommendationsModel = Joi.object({
  station_id: Joi.string()
    .optional()
    .description("ID of the train station as starting point"),

  query: Joi.string()
    .min(3)
    .max(500)
    .optional()
    .description("Natural language query for the AI assistant"),

  previous_destinations: Joi.array()
    .items(Joi.string())
    .optional()
    .default([])
    .description("Array of destination IDs already in the route"),

  filters: Joi.object({
    city_id: Joi.string()
      .optional()
      .description("Filter destinations by city"),

    category: Joi.array()
      .items(Joi.string().valid('LANDMARK', 'RESTAURANT', 'SHOPPING', 'ENTERTAINMENT', 'NATURE', 'HISTORICAL'))

      .optional()
      .description("Filter destinations by category"),

    min_rating: Joi.number()
      .min(0)
      .max(5)
      .optional()
      .description("Minimum rating filter"),

    max_distance_km: Joi.number()
      .min(0)
      .optional()
      .description("Maximum distance in kilometers"),
  }).optional().default({}),

  limit: Joi.number()
    .integer()
    .min(1)
    .max(20)
    .optional()
    .default(8)
    .description("Maximum number of recommendations to return"),
}).custom((value, helpers) => {
  
  if (!value.station_id && (!value.previous_destinations || value.previous_destinations.length === 0)) {
    return helpers.error('any.custom', {
      message: 'Either station_id or previous_destinations must be provided'
    });
  }
  return value;
});


export const customItineraryModel = Joi.object({
  destination_ids: Joi.array()
    .items(Joi.string())
    .min(1)
    .required()
    .description("Array of destination IDs selected by user"),

  station_id: Joi.string()
    .optional()
    .description("Starting station ID for the itinerary"),

  budget: Joi.number()
    .min(0)
    .optional()
    .description("Budget per person in IDR for filtering hotels"),

  people_count: Joi.number()
    .integer()
    .min(1)
    .optional()
    .default(1)
    .description("Number of people traveling"),

  filters: Joi.object({
    city_id: Joi.string()
      .optional()
      .description("Filter hotels by city"),

    hotel_rating: Joi.array()
      .items(Joi.string().valid('FIVE_STAR', 'FOUR_STAR', 'THREE_STAR', 'TWO_STAR'))
      .optional()
      .description("Filter hotels by rating"),
  }).optional().default({}),
});
