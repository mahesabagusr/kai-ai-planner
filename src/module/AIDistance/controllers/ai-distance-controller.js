import * as wrapper from '@/helpers/utils/wrapper.js';
import {
  ERROR as httpError,
  SUCCESS as http,
} from '@/helpers/http-status/status_code.js';
import AIDistanceService from '@/module/AIDistance/services/ai-distance-service.js';
import { isValidPayload } from '@/helpers/utils/validator.js';
import {
  aiRecommendationsModel,
  customItineraryModel,
} from '@/module/AIDistance/models/ai-distance-model.js';
import logger from '@/helpers/utils/logger.js';


const getAIRecommendations = async (req, res) => {
  try {
    const payload = { ...req.body };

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

    const Response = (result) => {
      if (result.err) {
        logger.error('AI Recommendations failed:', result.err);
        wrapper.response(
          res,
          "fail",
          result,
          result.err.message || "Failed to get AI recommendations",
          httpError.INTERNAL_ERROR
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


const getCustomItinerary = async (req, res) => {
  try {
    const payload = { ...req.body };

    const validatePayload = await isValidPayload(payload, customItineraryModel);

    if (validatePayload.err) {
      logger.error('Custom itinerary validation failed:', validatePayload.err);
      return wrapper.response(
        res,
        "fail",
        { err: validatePayload.err, data: null },
        "Invalid Payload",
        httpError.EXPECTATION_FAILED
      );
    }

    const postRequest = (data) => {
      return AIDistanceService.createCustomItinerary(data);
    };

    const Response = (result) => {
      if (result.err) {
        logger.error('Custom itinerary failed:', result.err);
        wrapper.response(
          res,
          "fail",
          result,
          result.err.message || "Failed to create custom itinerary",
          result.err.statusCode || httpError.INTERNAL_SERVER_ERROR
        );
      } else {
        wrapper.response(
          res,
          "success",
          result,
          "Custom itinerary created successfully",
          http.OK
        );
      }
    };

    const result = await postRequest(payload);
    Response(result);

  } catch (err) {
    logger.error('Custom itinerary error:', err);
    wrapper.response(
      res,
      "fail",
      { err: err.message, data: null },
      "Internal Server Error",
      httpError.INTERNAL_ERROR
    );
  }
};

export {
  getAIRecommendations,
  getCustomItinerary,
};
