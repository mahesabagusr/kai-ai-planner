import express from 'express';
import { createHotel, listHotels, getHotel, updateHotel, deleteHotel } from '@/module/Hotel/controllers/hotel-controllers.js';

const router = express.Router();

router.post('/', createHotel);

router.get('/', listHotels);
router.get('/:id', getHotel);
router.put('/:id', updateHotel);
router.delete('/:id', deleteHotel);

export default router;
