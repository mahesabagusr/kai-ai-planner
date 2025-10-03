import express from 'express';
import { createDestination, listDestinations, getDestination, updateDestination, deleteDestination } from '@/module/Destination/controllers/destination-controllers.js';
import { acceptImageFields, normalizeSingleFile } from '@/helpers/utils/multer.js';

const router = express.Router();

router.post('/', acceptImageFields, normalizeSingleFile, createDestination);
router.get('/', listDestinations);
router.get('/:id', getDestination);
router.put('/:id', acceptImageFields, normalizeSingleFile, updateDestination);
router.delete('/:id', deleteDestination);

export default router;
