import express from 'express';
import { createHotel, listHotels, getHotel, updateHotel, deleteHotel } from '@/module/Hotel/controllers/hotel-controllers.js';
import { acceptImageFields, normalizeSingleFile } from '@/helpers/utils/multer.js';

const router = express.Router();

router.post('/', acceptImageFields, normalizeSingleFile, createHotel);

router.get('/', listHotels);
router.get('/:id', getHotel);

router.put('/:id', acceptImageFields, normalizeSingleFile, updateHotel);

router.delete('/:id', deleteHotel);

export default router;
