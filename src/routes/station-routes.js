import express from 'express';
import { createStation, listStations, getStation, updateStation, deleteStation, getDestinationsNearStation } from '@/module/TrainStation/controllers/station-controllers.js';

const router = express.Router();

router.post('/', createStation);
router.get('/', listStations);
router.get('/getById', getStation);
router.put('/:id', updateStation);
router.delete('/:id', deleteStation);

router.get('/:id/destinations', getDestinationsNearStation);

export default router;
