import express from 'express';
import { createCity, listCities, getCity, updateCity, deleteCity } from '@/module/City/controllers/city-controllers.js';

const router = express.Router();

router.post('/', createCity);

router.get('/', listCities);
router.get('/:id', getCity);
router.put('/:id', updateCity);
router.delete('/:id', deleteCity);

export default router;
