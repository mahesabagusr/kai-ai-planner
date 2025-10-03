import * as wrapper from '@/helpers/utils/wrapper.js';
import {
  ERROR as httpError,
  SUCCESS as http,
} from '@/helpers/http-status/status_code.js';
import AIDistanceService from '@/module/AIDistance/services/ai-distance-service.js';
import { isValidPayload } from '@/helpers/utils/validator.js';
import {
  aiRecommendationsModel,
  simpleDistanceModel,
} from '@/module/AIDistance/models/ai-distance-model.js';
import logger from '@/helpers/utils/logger.js';

const getAIRecommendations = async (req, res) => {
  try {
    const payload = { ...req.body };

    // Validate payload
    const validatePayload = await isValidPayload(payload, aiRecommendationsModel);

    if (validatePayload.err) {
      logger.error('AI Recommendations validation failed:', validatePayload.err);
      return wrapper.response(
        res,
        "fail",
        { err: validatePayload.err, data: null },
        "Invalid Payload",
        httpError.EXPECTATION_FAILED
      );
    }

    const postRequest = (data) => {
      return AIDistanceService.getRecommendations(data);
    };

    // Handle response
    const Response = (result) => {
      if (result.err) {
        logger.error('AI Recommendations failed:', result.err);
        wrapper.response(
          res,
          "fail",
          result,
          result.err.message || "Failed to get AI recommendations",
          result.err.statusCode || httpError.INTERNAL_SERVER_ERROR
        );
      } else {
        wrapper.response(
          res,
          "success",
          result,
          "AI recommendations generated successfully",
          http.OK
        );
      }
    };

    // Execute
    const result = await postRequest(payload);
    Response(result);

  } catch (err) {
    logger.error('AI Recommendations error:', err);
    wrapper.response(
      res,
      "fail",
      { err: err.message, data: null },
      "Internal Server Error",
      httpError.INTERNAL_SERVER_ERROR
    );
  }
};

/**
 * Get simple distance calculations (fallback without AI)
 */
const getSimpleDistance = async (req, res) => {
  try {
    const payload = {
      station_id: req.params.station_id,
      ...req.query,
      ...(req.body || {}),
    };

    // Convert limit to number if present
    if (payload.limit) {
      payload.limit = parseInt(payload.limit);
    }

    // Convert destination_ids string to array if needed
    if (payload.destination_ids && typeof payload.destination_ids === 'string') {
      payload.destination_ids = payload.destination_ids.split(',').map(id => id.trim());
    }

    // Validate payload
    const validatePayload = await isValidPayload(payload, simpleDistanceModel);

    if (validatePayload.err) {
      logger.error('Simple distance validation failed:', validatePayload.err);
      return wrapper.response(
        res,
        "fail",
        { err: validatePayload.err, data: null },
        "Invalid Payload",
        httpError.EXPECTATION_FAILED
      );
    }

    // Process request
    const getRequest = (data) => {
      return AIDistanceService.getSimpleDistance(data);
    };

    // Handle response
    const Response = (result) => {
      if (result.err) {
        logger.error('Simple distance failed:', result.err);
        wrapper.response(
          res,
          "fail",
          result,
          result.err.message || "Failed to calculate distance",
          result.err.statusCode || httpError.INTERNAL_SERVER_ERROR
        );
      } else {
        wrapper.response(
          res,
          "success",
          result,
          "Distance calculated successfully",
          http.OK
        );
      }
    };

    // Execute
    const result = await getRequest(payload);
    Response(result);

  } catch (err) {
    logger.error('Simple distance error:', err);
    wrapper.response(
      res,
      "fail",
      { err: err.message, data: null },
      "Internal Server Error",
      httpError.INTERNAL_SERVER_ERROR
    );
  }
};

/**
 * Get available stations (helper endpoint)
 */
const getStations = async (req, res) => {
  try {
    const { default: AIDistanceRepository } = await import('@/module/AIDistance/repository/ai-distance-repository.js');

    const stations = await AIDistanceRepository.getAllStations();

    wrapper.response(
      res,
      "success",
      { data: stations },
      "Stations retrieved successfully",
      http.OK
    );

  } catch (err) {
    logger.error('Get stations error:', err);
    wrapper.response(
      res,
      "fail",
      { err: err.message, data: null },
      "Failed to retrieve stations",
      httpError.INTERNAL_SERVER_ERROR
    );
  }
};

/**
 * Get available cities (helper endpoint)
 */
const getCities = async (req, res) => {
  try {
    const { default: AIDistanceRepository } = await import('@/module/AIDistance/repository/ai-distance-repository.js');

    const cities = await AIDistanceRepository.getAllCities();

    wrapper.response(
      res,
      "success",
      { data: cities },
      "Cities retrieved successfully",
      http.OK
    );

  } catch (err) {
    logger.error('Get cities error:', err);
    wrapper.response(
      res,
      "fail",
      { err: err.message, data: null },
      "Failed to retrieve cities",
      httpError.INTERNAL_SERVER_ERROR
    );
  }
};

/**
 * Get available destination categories (helper endpoint)
 */
const getCategories = async (req, res) => {
  try {
    const { default: AIDistanceRepository } = await import('@/module/AIDistance/repository/ai-distance-repository.js');

    const categories = await AIDistanceRepository.getDestinationCategories();

    wrapper.response(
      res,
      "success",
      { data: categories },
      "Categories retrieved successfully",
      http.OK
    );

  } catch (err) {
    logger.error('Get categories error:', err);
    wrapper.response(
      res,
      "fail",
      { err: err.message, data: null },
      "Failed to retrieve categories",
      httpError.INTERNAL_SERVER_ERROR
    );
  }
};

export {
  getAIRecommendations,
  getSimpleDistance,
  getStations,
  getCities,
  getCategories,
};
