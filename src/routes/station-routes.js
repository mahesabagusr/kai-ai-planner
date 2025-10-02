import express from 'express';
import { createStation, listStations, getStation, updateStation, deleteStation, createDistance, listDistances, deleteDistance, destinationsByStation } from '@/module/TrainStation/controllers/station-controllers.js';

const router = express.Router();

router.post('/', createStation);

router.get('/', listStations);
router.get('/:id', getStation);
router.put('/:id', updateStation);
router.delete('/:id', deleteStation);

router.post('/distance', createDistance);
router.get('/:stationId/distances', listDistances);
router.delete('/distance/:distanceId', deleteDistance);

router.get('/:stationId/destinations', destinationsByStation);

export default router;
