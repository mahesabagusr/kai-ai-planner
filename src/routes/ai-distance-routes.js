import express from 'express';
import {
  getAIRecommendations,
  getCustomItinerary,
} from '@/module/AIDistance/controllers/ai-distance-controller.js';

const aiDistanceRouter = express.Router();


aiDistanceRouter.post('/recommendations', getAIRecommendations);

aiDistanceRouter.post('/custom-itinerary', getCustomItinerary);

export default aiDistanceRouter;
