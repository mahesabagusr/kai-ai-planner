import apiClient from "../config/apiClient";

/**
 * City Service
 * Handles all city-related API calls
 */

/**
 * Get all cities
 * @returns {Promise} - { status: boolean, data: Array, message: string }
 */
export const getCities = async () => {
  try {
    console.log("[CityService] Fetching all cities...");
    const response = await apiClient.get("/cities");

    console.log("[CityService] Successfully fetched cities");

    return {
      status: true,
      data: response.data.data || response.data,
      message: "Cities fetched successfully",
    };
  } catch (error) {
    console.error("[CityService] Error fetching cities:", error.message);

    if (error.response) {
      console.error("[CityService] Response status:", error.response.status);
      console.error("[CityService] Response data:", error.response.data);
    }

    return {
      status: false,
      data: [],
      message:
        error.response?.data?.message ||
        error.message ||
        "Failed to fetch cities",
    };
  }
};

/**
 * Get city by ID
 * @param {string|number} cityId - City ID
 * @returns {Promise} - { status: boolean, data: Object, message: string }
 */
export const getCityById = async (cityId) => {
  try {
    console.log(`[CityService] Fetching city with ID: ${cityId}`);
    const response = await apiClient.get(`/cities/${cityId}`);

    console.log(
      `[CityService] Successfully fetched city:`,
      response.data.data?.name || cityId
    );

    return {
      status: true,
      data: response.data.data || response.data,
      message: "City fetched successfully",
    };
  } catch (error) {
    console.error(
      `[CityService] Error fetching city ${cityId}:`,
      error.message
    );

    if (error.response) {
      console.error("[CityService] Response status:", error.response.status);
      console.error("[CityService] Response data:", error.response.data);
    }

    return {
      status: false,
      data: null,
      message:
        error.response?.data?.message ||
        error.message ||
        "Failed to fetch city",
    };
  }
};

/**
 * Search cities by name
 * @param {string} query - Search query
 * @returns {Promise} - { status: boolean, data: Array, message: string }
 */
export const searchCities = async (query) => {
  try {
    console.log(`[CityService] Searching cities with query: "${query}"`);
    const response = await apiClient.get("/cities/search", {
      params: { q: query },
    });

    console.log(
      `[CityService] Found ${response.data.data?.length || 0} cities`
    );

    return {
      status: true,
      data: response.data.data || response.data,
      message: "Cities searched successfully",
    };
  } catch (error) {
    console.error("[CityService] Error searching cities:", error.message);

    if (error.response) {
      console.error("[CityService] Response status:", error.response.status);
      console.error("[CityService] Response data:", error.response.data);
    }

    return {
      status: false,
      data: [],
      message:
        error.response?.data?.message ||
        error.message ||
        "Failed to search cities",
    };
  }
};

/**
 * Get cities by province
 * @param {string|number} provinceId - Province ID
 * @returns {Promise} - { status: boolean, data: Array, message: string }
 */
export const getCitiesByProvince = async (provinceId) => {
  try {
    console.log(`[CityService] Fetching cities for province ID: ${provinceId}`);
    const response = await apiClient.get("/cities", {
      params: { province_id: provinceId },
    });

    console.log(
      `[CityService] Found ${
        response.data.data?.length || 0
      } cities in province`
    );

    return {
      status: true,
      data: response.data.data || response.data,
      message: "Cities fetched successfully",
    };
  } catch (error) {
    console.error(
      `[CityService] Error fetching cities for province ${provinceId}:`,
      error.message
    );

    if (error.response) {
      console.error("[CityService] Response status:", error.response.status);
      console.error("[CityService] Response data:", error.response.data);
    }

    return {
      status: false,
      data: [],
      message:
        error.response?.data?.message ||
        error.message ||
        "Failed to fetch cities by province",
    };
  }
};

/**
 * Get popular cities
 * @param {number} limit - Number of cities to fetch (optional)
 * @returns {Promise} - { status: boolean, data: Array, message: string }
 */
export const getPopularCities = async (limit = 10) => {
  try {
    console.log(`[CityService] Fetching top ${limit} popular cities...`);
    const response = await apiClient.get("/city/popular", {
      params: { limit },
    });

    console.log(
      `[CityService] Successfully fetched ${
        response.data.data?.length || 0
      } popular cities`
    );

    return {
      status: true,
      data: response.data.data || response.data,
      message: "Popular cities fetched successfully",
    };
  } catch (error) {
    console.error(
      "[CityService] Error fetching popular cities:",
      error.message
    );

    if (error.response) {
      console.error("[CityService] Response status:", error.response.status);
      console.error("[CityService] Response data:", error.response.data);
    }

    return {
      status: false,
      data: [],
      message:
        error.response?.data?.message ||
        error.message ||
        "Failed to fetch popular cities",
    };
  }
};
