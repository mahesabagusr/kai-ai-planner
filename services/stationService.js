import apiClient from "../config/apiClient";

/**
 * Station Service
 * Handles all station-related API calls
 */

/**
 * Get station by city ID
 * @param {string} cityId - City ID
 * @returns {Promise} - Station details including station_id
 */
export const getStationByCityId = async (cityId) => {
  try {
    console.log(`[StationService] Fetching station for city_id: ${cityId}`);
    const response = await apiClient.get("/stations/getById", {
      params: { city_id: cityId },
    });
    console.log("[StationService] Station response:", response.data);
    return response.data;
  } catch (error) {
    console.error(
      `[StationService] Error fetching station for city ${cityId}:`,
      error
    );
    console.error("[StationService] Error details:", {
      message: error.message,
      status: error.response?.status,
      data: error.response?.data,
    });
    throw error;
  }
};

/**
 * Get all stations
 * @returns {Promise} - List of stations
 */
export const getAllStations = async () => {
  try {
    const response = await apiClient.get("/stations");
    return response.data;
  } catch (error) {
    console.error("[StationService] Error fetching stations:", error);
    throw error;
  }
};
