import * as wrapper from '@/helpers/utils/wrapper.js';
import { ERROR as httpError, SUCCESS as http } from '@/helpers/http-status/status_code.js';
import TripService from '../services/trip-service.js';
import logger from '@/helpers/utils/logger.js';
import { isValidPayload } from '@/helpers/utils/validator.js';
import { createTripModel, updateTripModel, addTripDestinationModel, updateTripDestinationModel, addTripHotelModel, removeTripHotelModel } from '../models/trip-model.js';

export const createTrip = async (req, res) => {
  try {
    const validated = isValidPayload(req.body, createTripModel);
    if (validated.err) return wrapper.response(res, 'fail', validated, 'Invalid Payload', httpError.BAD_REQUEST);
    const result = await TripService.create(validated.data);
    
    if (result.err) return wrapper.response(res, 'fail', result, 'Failed to create trip', httpError.BAD_REQUEST);
    return wrapper.response(res, 'success', result, 'Trip created', http.OK);
  } catch (err) {
    logger.error(`Unexpected error createTrip: ${err.message}`);
    return wrapper.response(res, 'fail', { err }, 'Unexpected error', httpError.INTERNAL_ERROR);
  }
};

export const listTrips = async (req, res) => {
  try {
    const { userId } = req.query;
    const result = await TripService.list({ userId });
    if (result.err) return wrapper.response(res, 'fail', result, 'Failed to list trips', httpError.BAD_REQUEST);
    return wrapper.response(res, 'success', result, 'Trips fetched', http.OK);
  } catch (err) {
    logger.error(`Unexpected error listTrips: ${err.message}`);
    return wrapper.response(res, 'fail', { err }, 'Unexpected error', httpError.INTERNAL_ERROR);
  }
};

export const getTrip = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await TripService.getById(id);
    if (result.err) return wrapper.response(res, 'fail', result, 'Trip not found', httpError.NOT_FOUND);
    return wrapper.response(res, 'success', result, 'Trip fetched', http.OK);
  } catch (err) {
    logger.error(`Unexpected error getTrip: ${err.message}`);
    return wrapper.response(res, 'fail', { err }, 'Unexpected error', httpError.INTERNAL_ERROR);
  }
};

export const updateTrip = async (req, res) => {
  try {
    const { id } = req.params;
    const validated = isValidPayload(req.body, updateTripModel);
    if (validated.err) return wrapper.response(res, 'fail', validated, 'Invalid Payload', httpError.BAD_REQUEST);
    const result = await TripService.update(id, validated.data);
    if (result.err) return wrapper.response(res, 'fail', result, 'Failed to update trip', httpError.BAD_REQUEST);
    return wrapper.response(res, 'success', result, 'Trip updated', http.OK);
  } catch (err) {
    logger.error(`Unexpected error updateTrip: ${err.message}`);
    return wrapper.response(res, 'fail', { err }, 'Unexpected error', httpError.INTERNAL_ERROR);
  }
};

export const deleteTrip = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await TripService.remove(id);
    if (result.err) return wrapper.response(res, 'fail', result, 'Failed to delete trip', httpError.BAD_REQUEST);
    return wrapper.response(res, 'success', result, 'Trip deleted', http.OK);
  } catch (err) {
    logger.error(`Unexpected error deleteTrip: ${err.message}`);
    return wrapper.response(res, 'fail', { err }, 'Unexpected error', httpError.INTERNAL_ERROR);
  }
};

// Destinations
export const addTripDestination = async (req, res) => {
  try {
    const validated = isValidPayload(req.body, addTripDestinationModel);
    if (validated.err) return wrapper.response(res, 'fail', validated, 'Invalid Payload', httpError.BAD_REQUEST);
    const result = await TripService.addDestination(validated.data);
    if (result.err) return wrapper.response(res, 'fail', result, 'Failed to add destination', httpError.BAD_REQUEST);
    return wrapper.response(res, 'success', result, 'Destination added', http.OK);
  } catch (err) {
    logger.error(`Unexpected error addTripDestination: ${err.message}`);
    return wrapper.response(res, 'fail', { err }, 'Unexpected error', httpError.INTERNAL_ERROR);
  }
};

export const updateTripDestination = async (req, res) => {
  try {
    const validated = isValidPayload(req.body, updateTripDestinationModel);
    if (validated.err) return wrapper.response(res, 'fail', validated, 'Invalid Payload', httpError.BAD_REQUEST);
    const result = await TripService.updateDestination(validated.data);
    if (result.err) return wrapper.response(res, 'fail', result, 'Failed to update destination mapping', httpError.BAD_REQUEST);
    return wrapper.response(res, 'success', result, 'Destination updated', http.OK);
  } catch (err) {
    logger.error(`Unexpected error updateTripDestination: ${err.message}`);
    return wrapper.response(res, 'fail', { err }, 'Unexpected error', httpError.INTERNAL_ERROR);
  }
};

export const removeTripDestination = async (req, res) => {
  try {
    const { tripId, destinationId } = req.params;
    const result = await TripService.removeDestination(tripId, destinationId);
    if (result.err) return wrapper.response(res, 'fail', result, 'Failed to remove destination', httpError.BAD_REQUEST);
    return wrapper.response(res, 'success', result, 'Destination removed', http.OK);
  } catch (err) {
    logger.error(`Unexpected error removeTripDestination: ${err.message}`);
    return wrapper.response(res, 'fail', { err }, 'Unexpected error', httpError.INTERNAL_ERROR);
  }
};

// Hotels
export const addTripHotel = async (req, res) => {
  try {
    const validated = isValidPayload(req.body, addTripHotelModel);
    if (validated.err) return wrapper.response(res, 'fail', validated, 'Invalid Payload', httpError.BAD_REQUEST);
    const result = await TripService.addHotel(validated.data);
    if (result.err) return wrapper.response(res, 'fail', result, 'Failed to add hotel', httpError.BAD_REQUEST);
    return wrapper.response(res, 'success', result, 'Hotel added', http.OK);
  } catch (err) {
    logger.error(`Unexpected error addTripHotel: ${err.message}`);
    return wrapper.response(res, 'fail', { err }, 'Unexpected error', httpError.INTERNAL_ERROR);
  }
};

export const removeTripHotel = async (req, res) => {
  try {
    const { tripId, hotelId } = req.params;
    const validated = isValidPayload(req.body, removeTripHotelModel);
    if (validated.err) return wrapper.response(res, 'fail', validated, 'Invalid Payload', httpError.BAD_REQUEST);
    const { check_in } = validated.data;
    const result = await TripService.removeHotel({ trip_id: tripId, hotel_id: hotelId, check_in });
    if (result.err) return wrapper.response(res, 'fail', result, 'Failed to remove hotel', httpError.BAD_REQUEST);
    return wrapper.response(res, 'success', result, 'Hotel removed', http.OK);
  } catch (err) {
    logger.error(`Unexpected error removeTripHotel: ${err.message}`);
    return wrapper.response(res, 'fail', { err }, 'Unexpected error', httpError.INTERNAL_ERROR);
  }
};
