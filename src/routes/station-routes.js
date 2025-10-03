import express from 'express';
import { createStation, listStations, getStation, updateStation, deleteStation, getDestinationsNearStation } from '@/module/TrainStation/controllers/station-controllers.js';

const router = express.Router();

// CRUD for stations
router.post('/', createStation);
router.get('/', listStations);
router.get('/:id', getStation);
router.put('/:id', updateStation);
router.delete('/:id', deleteStation);

// Get destinations near a station
router.get('/:id/destinations', getDestinationsNearStation);

export default router;
