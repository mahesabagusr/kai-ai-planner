import apiClient from "../config/apiClient";

/**
 * Trip Service
 * Handles all trip-related API calls
 */

/**
 * Create a new trip plan
 * @param {Object} tripData - Trip planning data
 * @returns {Promise} API response
 */
export const createTrip = async (tripData) => {
  try {
    const response = await apiClient.post("/trips", tripData);
    return response.data;
  } catch (error) {
    throw error;
  }
};

/**
 * Get trip by ID
 * @param {string} tripId - Trip ID
 * @returns {Promise} API response
 */
export const getTripById = async (tripId) => {
  try {
    const response = await apiClient.get(`/trips/${tripId}`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

/**
 * Update trip
 * @param {string} tripId - Trip ID
 * @param {Object} updates - Updated trip data
 * @returns {Promise} API response
 */
export const updateTrip = async (tripId, updates) => {
  try {
    const response = await apiClient.put(`/trips/${tripId}`, updates);
    return response.data;
  } catch (error) {
    throw error;
  }
};

/**
 * Delete trip
 * @param {string} tripId - Trip ID
 * @returns {Promise} API response
 */
export const deleteTrip = async (tripId) => {
  try {
    const response = await apiClient.delete(`/trips/${tripId}`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

/**
 * Get user's trip history
 * @returns {Promise} API response
 */
export const getTripHistory = async () => {
  try {
    const response = await apiClient.get("/trips/history");
    return response.data;
  } catch (error) {
    throw error;
  }
};

/**
 * Save trip to history
 * @param {string} tripId - Trip ID
 * @returns {Promise} API response
 */
export const saveTripToHistory = async (tripId) => {
  try {
    const response = await apiClient.post(`/trips/${tripId}/save`);
    return response.data;
  } catch (error) {
    throw error;
  }
};
