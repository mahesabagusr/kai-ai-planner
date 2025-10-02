import * as wrapper from '@/helpers/utils/wrapper.js';
import { ERROR as httpError, SUCCESS as http } from '@/helpers/http-status/status_code.js';
import StationService from '../services/station-service.js';
import logger from '@/helpers/utils/logger.js';
import { isValidPayload } from '@/helpers/utils/validator.js';
import { createStationModel, updateStationModel, createDistanceModel } from '../models/station-model.js';

export const createStation = async (req, res) => {
  try {
    const validated = isValidPayload(req.body, createStationModel);
    if (validated.err) return wrapper.response(res, 'fail', validated, 'Invalid Payload', httpError.BAD_REQUEST);
    const result = await StationService.create(validated.data);
    if (result.err) return wrapper.response(res, 'fail', result, 'Failed to create station', httpError.BAD_REQUEST);
    return wrapper.response(res, 'success', result, 'Station created', http.OK);
  } catch (err) {
    logger.error(`Unexpected error createStation: ${err.message}`);
    return wrapper.response(res, 'fail', { err }, 'Unexpected error', httpError.INTERNAL_ERROR);
  }
};

export const listStations = async (req, res) => {
  try {
    const { name } = req.query;
    const result = await StationService.list({ name });
    if (result.err) return wrapper.response(res, 'fail', result, 'Failed to list stations', httpError.BAD_REQUEST);
    return wrapper.response(res, 'success', result, 'Stations fetched', http.OK);
  } catch (err) {
    logger.error(`Unexpected error listStations: ${err.message}`);
    return wrapper.response(res, 'fail', { err }, 'Unexpected error', httpError.INTERNAL_ERROR);
  }
};

export const getStation = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await StationService.getById(id);
    if (result.err) return wrapper.response(res, 'fail', result, 'Station not found', httpError.NOT_FOUND);
    return wrapper.response(res, 'success', result, 'Station fetched', http.OK);
  } catch (err) {
    logger.error(`Unexpected error getStation: ${err.message}`);
    return wrapper.response(res, 'fail', { err }, 'Unexpected error', httpError.INTERNAL_ERROR);
  }
};

export const updateStation = async (req, res) => {
  try {
    const { id } = req.params;
    const validated = isValidPayload(req.body, updateStationModel);
    if (validated.err) return wrapper.response(res, 'fail', validated, 'Invalid Payload', httpError.BAD_REQUEST);
    const result = await StationService.update(id, validated.data);
    if (result.err) return wrapper.response(res, 'fail', result, 'Failed to update station', httpError.BAD_REQUEST);
    return wrapper.response(res, 'success', result, 'Station updated', http.OK);
  } catch (err) {
    logger.error(`Unexpected error updateStation: ${err.message}`);
    return wrapper.response(res, 'fail', { err }, 'Unexpected error', httpError.INTERNAL_ERROR);
  }
};

export const deleteStation = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await StationService.remove(id);
    if (result.err) return wrapper.response(res, 'fail', result, 'Failed to delete station', httpError.BAD_REQUEST);
    return wrapper.response(res, 'success', result, 'Station deleted', http.OK);
  } catch (err) {
    logger.error(`Unexpected error deleteStation: ${err.message}`);
    return wrapper.response(res, 'fail', { err }, 'Unexpected error', httpError.INTERNAL_ERROR);
  }
};

// Distances
export const createDistance = async (req, res) => {
  try {
    const validated = isValidPayload(req.body, createDistanceModel);
    if (validated.err) return wrapper.response(res, 'fail', validated, 'Invalid Payload', httpError.BAD_REQUEST);
    const result = await StationService.createDistance(validated.data);
    if (result.err) return wrapper.response(res, 'fail', result, 'Failed to create distance', httpError.BAD_REQUEST);
    return wrapper.response(res, 'success', result, 'Distance created', http.OK);
  } catch (err) {
    logger.error(`Unexpected error createDistance: ${err.message}`);
    return wrapper.response(res, 'fail', { err }, 'Unexpected error', httpError.INTERNAL_ERROR);
  }
};

export const listDistances = async (req, res) => {
  try {
    const { stationId } = req.params;
    const result = await StationService.listDistances(stationId);
    if (result.err) return wrapper.response(res, 'fail', result, 'Failed to list distances', httpError.BAD_REQUEST);
    return wrapper.response(res, 'success', result, 'Distances fetched', http.OK);
  } catch (err) {
    logger.error(`Unexpected error listDistances: ${err.message}`);
    return wrapper.response(res, 'fail', { err }, 'Unexpected error', httpError.INTERNAL_ERROR);
  }
};

export const deleteDistance = async (req, res) => {
  try {
    const { distanceId } = req.params;
    const result = await StationService.removeDistance(distanceId);
    if (result.err) return wrapper.response(res, 'fail', result, 'Failed to delete distance', httpError.BAD_REQUEST);
    return wrapper.response(res, 'success', result, 'Distance deleted', http.OK);
  } catch (err) {
    logger.error(`Unexpected error deleteDistance: ${err.message}`);
    return wrapper.response(res, 'fail', { err }, 'Unexpected error', httpError.INTERNAL_ERROR);
  }
};

export const destinationsByStation = async (req, res) => {
  try {
    const { stationId } = req.params;
    const result = await StationService.destinationsByStation(stationId);
    if (result.err) return wrapper.response(res, 'fail', result, 'Failed to list destinations', httpError.BAD_REQUEST);
    return wrapper.response(res, 'success', result, 'Destinations fetched', http.OK);
  } catch (err) {
    logger.error(`Unexpected error destinationsByStation: ${err.message}`);
    return wrapper.response(res, 'fail', { err }, 'Unexpected error', httpError.INTERNAL_ERROR);
  }
};
