import express from 'express';
import { saveAIItinerary, getUserTrips, getTripDetail } from '@/module/Trip/controllers/trip-controllers.js';

const router = express.Router();

router.post('/save-itinerary', saveAIItinerary);

router.get('/user/:user_id', getUserTrips);

router.get('/:trip_id', getTripDetail);

export default router;
