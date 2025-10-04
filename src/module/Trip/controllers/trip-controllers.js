import * as wrapper from '@/helpers/utils/wrapper.js';
import { ERROR as httpError, SUCCESS as http } from '@/helpers/http-status/status_code.js';
import TripService from '../services/trip-service.js';
import logger from '@/helpers/utils/logger.js';
import { isValidPayload } from '@/helpers/utils/validator.js';
import { saveAIItineraryModel } from '../models/trip-model.js';

export const saveAIItinerary = async (req, res) => {
  try {
    console.log('Request Body:', req.body);

    const validated = isValidPayload(req.body, saveAIItineraryModel);
    if (validated.err) {
      logger.error('Save AI Itinerary validation failed:', validated.err);
      return wrapper.response(res, 'fail', validated, 'Invalid Payload', httpError.BAD_REQUEST);
    }

    const result = await TripService.saveAIItinerary(validated.data);

    if (result.err) {
      logger.error('Save AI Itinerary failed:', result.err);
      return wrapper.response(res, 'fail', result, 'Failed to save AI itinerary', httpError.BAD_REQUEST);
    }

    return wrapper.response(res, 'success', result, 'AI itinerary saved successfully', http.OK);
  } catch (err) {
    logger.error(`Unexpected error saveAIItinerary: ${err.message}`);
    return wrapper.response(res, 'fail', { err: err.message }, 'Unexpected error', httpError.INTERNAL_ERROR);
  }
};

export const getUserTrips = async (req, res) => {
  try {
    const { user_id } = req.params;

    if (!user_id) {
      return wrapper.response(res, 'fail', null, 'User ID is required', httpError.BAD_REQUEST);
    }

    const result = await TripService.getUserTrips(user_id);

    if (result.err) {
      logger.error('Get User Trips failed:', result.err);
      return wrapper.response(res, 'fail', result, 'Failed to get user trips', httpError.BAD_REQUEST);
    }

    return wrapper.response(res, 'success', result, 'User trips retrieved successfully', http.OK);
  } catch (err) {
    logger.error(`Unexpected error getUserTrips: ${err.message}`);
    return wrapper.response(res, 'fail', { err: err.message }, 'Unexpected error', httpError.INTERNAL_ERROR);
  }
};

export const getTripDetail = async (req, res) => {
  try {
    const { trip_id } = req.params;

    if (!trip_id) {
      return wrapper.response(res, 'fail', null, 'Trip ID is required', httpError.BAD_REQUEST);
    }

    const result = await TripService.getTripDetail(trip_id);

    if (result.err) {
      logger.error('Get Trip Detail failed:', result.err);
      const statusCode = result.err.statusCode || httpError.BAD_REQUEST;
      return wrapper.response(res, 'fail', result, result.err.message || 'Failed to get trip detail', statusCode);
    }

    return wrapper.response(res, 'success', result, 'Trip detail retrieved successfully', http.OK);
  } catch (err) {
    logger.error(`Unexpected error getTripDetail: ${err.message}`);
    return wrapper.response(res, 'fail', { err: err.message }, 'Unexpected error', httpError.INTERNAL_ERROR);
  }
};
