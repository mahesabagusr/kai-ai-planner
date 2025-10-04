import apiClient from "../config/apiClient";

/**
 * Hotel Service
 * Handles all hotel-related API calls
 */

/**
 * Get hotel recommendations
 * @param {string} city - City name
 * @param {Object} filters - Filter options (budget, rating, etc.)
 * @returns {Promise} API response
 */
export const getHotelRecommendations = async (city, filters = {}) => {
  try {
    const params = new URLSearchParams();
    params.append("city", city);

    Object.keys(filters).forEach((key) => {
      if (filters[key]) {
        params.append(key, filters[key]);
      }
    });

    const response = await apiClient.get(
      `/hotels/recommendations?${params.toString()}`
    );
    return response.data;
  } catch (error) {
    throw error;
  }
};

/**
 * Get hotel details by ID
 * @param {string} hotelId - Hotel ID
 * @returns {Promise} API response
 */
export const getHotelById = async (hotelId) => {
  try {
    const response = await apiClient.get(`/hotels/${hotelId}`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

/**
 * Search hotels
 * @param {string} city - City name
 * @param {string} query - Search query
 * @returns {Promise} API response
 */
export const searchHotels = async (city, query) => {
  try {
    const params = new URLSearchParams();
    params.append("city", city);
    params.append("q", query);

    const response = await apiClient.get(`/hotels/search?${params.toString()}`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

/**
 * Get hotel availability
 * @param {string} hotelId - Hotel ID
 * @param {string} checkIn - Check-in date (ISO format)
 * @param {string} checkOut - Check-out date (ISO format)
 * @returns {Promise} API response
 */
export const checkHotelAvailability = async (hotelId, checkIn, checkOut) => {
  try {
    const response = await apiClient.get(`/hotels/${hotelId}/availability`, {
      params: {
        checkIn,
        checkOut,
      },
    });
    return response.data;
  } catch (error) {
    throw error;
  }
};
