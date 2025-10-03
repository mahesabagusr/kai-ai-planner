import Joi from "joi";

/**
 * Validation model for AI-powered recommendations request
 */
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

    category: Joi.string()
      .valid('LANDMARK', 'RESTAURANT', 'SHOPPING', 'ENTERTAINMENT', 'NATURE', 'HISTORICAL')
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
  // At least one of station_id or previous_destinations must be provided
  if (!value.station_id && (!value.previous_destinations || value.previous_destinations.length === 0)) {
    return helpers.error('any.custom', {
      message: 'Either station_id or previous_destinations must be provided'
    });
  }
  return value;
});

/**
 * Validation model for simple distance calculation (non-AI)
 */
export const simpleDistanceModel = Joi.object({
  station_id: Joi.string()
    .required()
    .description("ID of the train station as starting point"),

  destination_ids: Joi.array()
    .items(Joi.string())
    .optional()
    .description("Optional array of specific destination IDs to check distance for"),

  limit: Joi.number()
    .integer()
    .min(1)
    .max(50)
    .optional()
    .default(10)
    .description("Maximum number of destinations to return"),
});

/**
 * Validation model for route optimization
 */
export const routeOptimizationModel = Joi.object({
  station_id: Joi.string()
    .required()
    .description("Starting station ID"),

  destination_ids: Joi.array()
    .items(Joi.string())
    .min(2)
    .required()
    .description("Array of destination IDs to visit"),

  return_to_start: Joi.boolean()
    .optional()
    .default(false)
    .description("Whether to return to starting point"),
});
