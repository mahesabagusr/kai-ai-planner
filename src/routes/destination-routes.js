import express from 'express';
import { createDestination, listDestinations, getDestination, updateDestination, deleteDestination } from '@/module/Destination/controllers/destination-controllers.js';

const router = express.Router();

router.post('/', createDestination);

router.get('/', listDestinations);
router.get('/:id', getDestination);
router.put('/:id', updateDestination);
router.delete('/:id', deleteDestination);

export default router;
