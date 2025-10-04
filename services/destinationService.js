import apiClient from "../config/apiClient";

/**
 * Destination Service
 * Handles all destination-related API calls
 */

/**
 * Get available destinations by city and categories
 * @param {string} city - City name
 * @param {Array} categories - Array of destination categories
 * @returns {Promise} API response
 */
export const getDestinations = async (city, categories = []) => {
  try {
    const params = new URLSearchParams();
    params.append("city", city);
    if (categories.length > 0) {
      params.append("categories", categories.join(","));
    }

    const response = await apiClient.get(`/destinations?${params.toString()}`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

/**
 * Get destinations by city ID and category
 * @param {string} cityId - City ID
 * @param {string} category - Destination category (LANDMARK, KULINER, BELANJA, ALAM)
 * @returns {Promise} API response
 */
export const getDestinationsByCityAndCategory = async (cityId, category) => {
  try {
    const params = new URLSearchParams();
    params.append("cityId", cityId);
    params.append("category", category);

    const response = await apiClient.get(`/destinations?${params.toString()}`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

/**
 * Get destinations count by city
 * @param {string} city - City name
 * @returns {Promise} API response
 */
export const getDestinationsCount = async (city) => {
  try {
    const response = await apiClient.get(`/destinations/count?city=${city}`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

/**
 * Get total destinations count by city ID and category
 * @param {string} cityId - City ID
 * @param {string} category - Destination category (LANDMARK, RESTAURANT, SHOPPING, etc.)
 * @returns {Promise} API response with count
 */
export const getDestinationsCountByCityId = async (cityId, category) => {
  try {
    const params = new URLSearchParams();
    params.append("cityId", cityId);
    params.append("category", category);

    const response = await apiClient.get(`/destinations?${params.toString()}`);

    // Return count from response data
    if (response.data && Array.isArray(response.data.data)) {
      return {
        status: true,
        count: response.data.data.length,
        data: response.data.data,
      };
    }

    return { status: false, count: 0 };
  } catch (error) {
    console.error(
      "[DestinationService] Error fetching destinations count:",
      error
    );
    throw error;
  }
};

/**
 * Get destination details by ID
 * @param {string} destinationId - Destination ID
 * @returns {Promise} API response
 */
export const getDestinationById = async (destinationId) => {
  try {
    const response = await apiClient.get(`/destinations/${destinationId}`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

/**
 * Get destination categories
 * @returns {Promise} API response
 */
export const getDestinationCategories = async () => {
  try {
    const response = await apiClient.get("/destinations/categories");
    return response.data;
  } catch (error) {
    throw error;
  }
};

/**
 * Search destinations
 * @param {string} query - Search query
 * @param {string} city - City name (optional)
 * @returns {Promise} API response
 */
export const searchDestinations = async (query, city = null) => {
  try {
    const params = new URLSearchParams();
    params.append("q", query);
    if (city) {
      params.append("city", city);
    }

    const response = await apiClient.get(
      `/destinations/search?${params.toString()}`
    );
    return response.data;
  } catch (error) {
    throw error;
  }
};
