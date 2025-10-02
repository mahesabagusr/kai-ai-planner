import * as wrapper from '@/helpers/utils/wrapper.js';
import { ERROR as httpError, SUCCESS as http } from '@/helpers/http-status/status_code.js';
import CityService from '../services/city-service.js';
import logger from '@/helpers/utils/logger.js';
import { isValidPayload } from '@/helpers/utils/validator.js';
import { createCityModel, updateCityModel } from '../models/city-model.js';

export const createCity = async (req, res) => {
  try {
    const validated = isValidPayload(req.body, createCityModel);
    if (validated.err) return wrapper.response(res, 'fail', validated, 'Invalid Payload', httpError.BAD_REQUEST);
    const result = await CityService.create(validated.data);
    if (result.err) {
      return wrapper.response(res, 'fail', result, 'Failed to create city', httpError.BAD_REQUEST);
    }
    return wrapper.response(res, 'success', result, 'City created', http.OK);
  } catch (err) {
    logger.error(`Unexpected error createCity: ${err.message}`);
    return wrapper.response(res, 'fail', { err }, 'Unexpected error', httpError.INTERNAL_ERROR);
  }
};

export const listCities = async (req, res) => {
  try {
    const result = await CityService.list();
    if (result.err) return wrapper.response(res, 'fail', result, 'Failed to list cities', httpError.BAD_REQUEST);
    return wrapper.response(res, 'success', result, 'Cities fetched', http.OK);
  } catch (err) {
    logger.error(`Unexpected error listCities: ${err.message}`);
    return wrapper.response(res, 'fail', { err }, 'Unexpected error', httpError.INTERNAL_ERROR);
  }
};

export const getCity = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await CityService.getById(id);
    if (result.err) return wrapper.response(res, 'fail', result, 'City not found', httpError.NOT_FOUND);
    return wrapper.response(res, 'success', result, 'City fetched', http.OK);
  } catch (err) {
    logger.error(`Unexpected error getCity: ${err.message}`);
    return wrapper.response(res, 'fail', { err }, 'Unexpected error', httpError.INTERNAL_ERROR);
  }
};

export const updateCity = async (req, res) => {
  try {
    const { id } = req.params;
    const validated = isValidPayload(req.body, updateCityModel);
    if (validated.err) return wrapper.response(res, 'fail', validated, 'Invalid Payload', httpError.BAD_REQUEST);
    const result = await CityService.update(id, validated.data);
    if (result.err) return wrapper.response(res, 'fail', result, 'Failed to update city', httpError.BAD_REQUEST);
    return wrapper.response(res, 'success', result, 'City updated', http.OK);
  } catch (err) {
    logger.error(`Unexpected error updateCity: ${err.message}`);
    return wrapper.response(res, 'fail', { err }, 'Unexpected error', httpError.INTERNAL_ERROR);
  }
};

export const deleteCity = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await CityService.remove(id);
    if (result.err) return wrapper.response(res, 'fail', result, 'Failed to delete city', httpError.BAD_REQUEST);
    return wrapper.response(res, 'success', result, 'City deleted', http.OK);
  } catch (err) {
    logger.error(`Unexpected error deleteCity: ${err.message}`);
    return wrapper.response(res, 'fail', { err }, 'Unexpected error', httpError.INTERNAL_ERROR);
  }
};
