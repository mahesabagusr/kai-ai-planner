import * as wrapper from '@/helpers/utils/wrapper.js';
import { ERROR as httpError, SUCCESS as http } from '@/helpers/http-status/status_code.js';
import DestinationService from '../services/destination-service.js';
import logger from '@/helpers/utils/logger.js';
import { isValidPayload } from '@/helpers/utils/validator.js';
import { createDestinationModel, updateDestinationModel } from '../models/destination-model.js';

export const createDestination = async (req, res) => {
  try {
    const validated = isValidPayload(req.body, createDestinationModel);
    if (validated.err) return wrapper.response(res, 'fail', validated, 'Invalid Payload', httpError.BAD_REQUEST);
    const result = await DestinationService.create(validated.data);
    if (result.err) return wrapper.response(res, 'fail', result, 'Failed to create destination', httpError.BAD_REQUEST);
    return wrapper.response(res, 'success', result, 'Destination created', http.OK);
  } catch (err) {
    logger.error(`Unexpected error createDestination: ${err.message}`);
    return wrapper.response(res, 'fail', { err }, 'Unexpected error', httpError.INTERNAL_ERROR);
  }
};

export const listDestinations = async (req, res) => {
  try {
    const { cityId, category } = req.query;
    const result = await DestinationService.list({ cityId, category });
    if (result.err) return wrapper.response(res, 'fail', result, 'Failed to list destinations', httpError.BAD_REQUEST);
    return wrapper.response(res, 'success', result, 'Destinations fetched', http.OK);
  } catch (err) {
    logger.error(`Unexpected error listDestinations: ${err.message}`);
    return wrapper.response(res, 'fail', { err }, 'Unexpected error', httpError.INTERNAL_ERROR);
  }
};

export const getDestination = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await DestinationService.getById(id);
    if (result.err) return wrapper.response(res, 'fail', result, 'Destination not found', httpError.NOT_FOUND);
    return wrapper.response(res, 'success', result, 'Destination fetched', http.OK);
  } catch (err) {
    logger.error(`Unexpected error getDestination: ${err.message}`);
    return wrapper.response(res, 'fail', { err }, 'Unexpected error', httpError.INTERNAL_ERROR);
  }
};

export const updateDestination = async (req, res) => {
  try {
    const { id } = req.params;
    const validated = isValidPayload(req.body, updateDestinationModel);
    if (validated.err) return wrapper.response(res, 'fail', validated, 'Invalid Payload', httpError.BAD_REQUEST);
    const result = await DestinationService.update(id, validated.data);
    if (result.err) return wrapper.response(res, 'fail', result, 'Failed to update destination', httpError.BAD_REQUEST);
    return wrapper.response(res, 'success', result, 'Destination updated', http.OK);
  } catch (err) {
    logger.error(`Unexpected error updateDestination: ${err.message}`);
    return wrapper.response(res, 'fail', { err }, 'Unexpected error', httpError.INTERNAL_ERROR);
  }
};

export const deleteDestination = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await DestinationService.remove(id);
    if (result.err) return wrapper.response(res, 'fail', result, 'Failed to delete destination', httpError.BAD_REQUEST);
    return wrapper.response(res, 'success', result, 'Destination deleted', http.OK);
  } catch (err) {
    logger.error(`Unexpected error deleteDestination: ${err.message}`);
    return wrapper.response(res, 'fail', { err }, 'Unexpected error', httpError.INTERNAL_ERROR);
  }
};
