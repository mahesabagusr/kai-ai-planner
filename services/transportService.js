import apiClient from "../config/apiClient";

/**
 * Transport Service
 * Handles all transport-related API calls
 */

/**
 * Get transport recommendations
 * @param {string} from - Origin location
 * @param {string} to - Destination location
 * @param {string} city - City name
 * @returns {Promise} API response
 */
export const getTransportRecommendations = async (from, to, city) => {
  try {
    const response = await apiClient.get("/transport/recommendations", {
      params: {
        from,
        to,
        city,
      },
    });
    return response.data;
  } catch (error) {
    throw error;
  }
};

/**
 * Get available transport types in a city
 * @param {string} city - City name
 * @returns {Promise} API response
 */
export const getTransportTypes = async (city) => {
  try {
    const response = await apiClient.get(`/transport/types?city=${city}`);
    return response.data;
  } catch (error) {
    throw error;
  }
};
