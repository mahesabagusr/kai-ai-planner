import express from 'express';
import {
  getAIRecommendations,
  getSimpleDistance,
  getStations,
  getCities,
  getCategories,
} from '@/module/AIDistance/controllers/ai-distance-controller.js';

const aiDistanceRouter = express.Router();

/**
 * POST /api/ai-distance/recommendations
 * Get AI-powered destination recommendations using Gemini AI
 * 
 * Body:
 * {
 *   "station_id": "station123", // optional if previous_destinations provided
 *   "query": "Find restaurants near me", // optional natural language query
 *   "previous_destinations": ["dest1", "dest2"], // optional array of destination IDs
 *   "filters": {
 *     "city_id": "city123", // optional
 *     "category": "RESTAURANT", // optional
 *     "min_rating": 4.0, // optional
 *     "max_distance_km": 5 // optional
 *   },
 *   "limit": 8 // optional, default 8
 * }
 */
aiDistanceRouter.post('/recommendations', getAIRecommendations);

/**
 * GET /api/ai-distance/simple/:station_id
 * Get simple distance calculations without AI
 * 
 * Params:
 *   - station_id: ID of the starting station
 * 
 * Query:
 *   - destination_ids: comma-separated destination IDs (optional)
 *   - limit: number of results (optional, default 10)
 */
aiDistanceRouter.get('/simple/:station_id', getSimpleDistance);

/**
 * POST /api/ai-distance/simple/:station_id
 * Get simple distance calculations without AI (POST version)
 */
aiDistanceRouter.post('/simple/:station_id', getSimpleDistance);

/**
 * GET /api/ai-distance/stations
 * Get all available train stations
 */
aiDistanceRouter.get('/stations', getStations);

/**
 * GET /api/ai-distance/cities
 * Get all available cities
 */
aiDistanceRouter.get('/cities', getCities);

/**
 * GET /api/ai-distance/categories
 * Get all available destination categories
 */
aiDistanceRouter.get('/categories', getCategories);

export default aiDistanceRouter;
