import * as wrapper from '@/helpers/utils/wrapper.js';
import { ERROR as httpError, SUCCESS as http } from '@/helpers/http-status/status_code.js';
import HotelService from '../services/hotel-service.js';
import logger from '@/helpers/utils/logger.js';
import { isValidPayload } from '@/helpers/utils/validator.js';
import { createHotelModel, updateHotelModel } from '../models/hotel-model.js';

export const createHotel = async (req, res) => {
  try {
    const validated = isValidPayload(req.body, createHotelModel);
    if (validated.err) return wrapper.response(res, 'fail', validated, 'Invalid Payload', httpError.BAD_REQUEST);
    const result = await HotelService.create(validated.data);
    if (result.err) return wrapper.response(res, 'fail', result, 'Failed to create hotel', httpError.BAD_REQUEST);
    return wrapper.response(res, 'success', result, 'Hotel created', http.OK);
  } catch (err) {
    logger.error(`Unexpected error createHotel: ${err.message}`);
    return wrapper.response(res, 'fail', { err }, 'Unexpected error', httpError.INTERNAL_ERROR);
  }
};

export const listHotels = async (req, res) => {
  try {
    const { cityId, rating } = req.query;
    const result = await HotelService.list({ cityId, rating });
    if (result.err) return wrapper.response(res, 'fail', result, 'Failed to list hotels', httpError.BAD_REQUEST);
    return wrapper.response(res, 'success', result, 'Hotels fetched', http.OK);
  } catch (err) {
    logger.error(`Unexpected error listHotels: ${err.message}`);
    return wrapper.response(res, 'fail', { err }, 'Unexpected error', httpError.INTERNAL_ERROR);
  }
};

export const getHotel = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await HotelService.getById(id);
    if (result.err) return wrapper.response(res, 'fail', result, 'Hotel not found', httpError.NOT_FOUND);
    return wrapper.response(res, 'success', result, 'Hotel fetched', http.OK);
  } catch (err) {
    logger.error(`Unexpected error getHotel: ${err.message}`);
    return wrapper.response(res, 'fail', { err }, 'Unexpected error', httpError.INTERNAL_ERROR);
  }
};

export const updateHotel = async (req, res) => {
  try {
    const { id } = req.params;
    const validated = isValidPayload(req.body, updateHotelModel);
    if (validated.err) return wrapper.response(res, 'fail', validated, 'Invalid Payload', httpError.BAD_REQUEST);
    const result = await HotelService.update(id, validated.data);
    if (result.err) return wrapper.response(res, 'fail', result, 'Failed to update hotel', httpError.BAD_REQUEST);
    return wrapper.response(res, 'success', result, 'Hotel updated', http.OK);
  } catch (err) {
    logger.error(`Unexpected error updateHotel: ${err.message}`);
    return wrapper.response(res, 'fail', { err }, 'Unexpected error', httpError.INTERNAL_ERROR);
  }
};

export const deleteHotel = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await HotelService.remove(id);
    if (result.err) return wrapper.response(res, 'fail', result, 'Failed to delete hotel', httpError.BAD_REQUEST);
    return wrapper.response(res, 'success', result, 'Hotel deleted', http.OK);
  } catch (err) {
    logger.error(`Unexpected error deleteHotel: ${err.message}`);
    return wrapper.response(res, 'fail', { err }, 'Unexpected error', httpError.INTERNAL_ERROR);
  }
};
