import express from 'express';
import { createTrip, listTrips, getTrip, updateTrip, deleteTrip, addTripDestination, updateTripDestination, removeTripDestination, addTripHotel, removeTripHotel } from '@/module/Trip/controllers/trip-controllers.js';

const router = express.Router();

router.post('/', createTrip);
router.get('/', listTrips);
router.get('/:id', getTrip);
router.put('/:id', updateTrip);
router.delete('/:id', deleteTrip);

// Trip destinations
router.post('/destination', addTripDestination);
router.put('/destination', updateTripDestination);
router.delete('/:tripId/destination/:destinationId', removeTripDestination);

// Trip hotels
router.post('/hotel', addTripHotel);
router.delete('/:tripId/hotel/:hotelId', removeTripHotel);

export default router;
