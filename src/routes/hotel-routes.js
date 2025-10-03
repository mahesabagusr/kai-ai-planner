import express from 'express';
import { createHotel, listHotels, getHotel, updateHotel, deleteHotel } from '@/module/Hotel/controllers/hotel-controllers.js';
import { acceptImageFields, normalizeSingleFile } from '@/helpers/utils/multer.js';

const router = express.Router();

// Create hotel with image upload (required)
router.post('/', acceptImageFields, normalizeSingleFile, createHotel);

// List and get hotels
router.get('/', listHotels);
router.get('/:id', getHotel);

// Update hotel with optional image upload
router.put('/:id', acceptImageFields, normalizeSingleFile, updateHotel);

// Delete hotel
router.delete('/:id', deleteHotel);

export default router;
