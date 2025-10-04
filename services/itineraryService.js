import apiClient from "../config/apiClient";

/**
 * Itinerary Service
 * Handles all itinerary-related API calls
 */

/**
 * Generate itinerary
 * @param {Object} tripData - Trip data including destinations, dates, budget
 * @param {Array} selectedHotels - Array of selected hotel IDs
 * @param {boolean} includeTransport - Whether to include transport recommendations
 * @returns {Promise} API response
 */
export const generateItinerary = async (
  tripData,
  selectedHotels = [],
  includeTransport = false
) => {
  try {
    const response = await apiClient.post("/ai-distance/recommendations", {
      tripData,
      selectedHotels,
      includeTransport,
    });
    return response.data;
  } catch (error) {
    throw error;
  }
};

/**
 * Get custom itinerary based on selected destinations
 * @param {Object} params - Request parameters
 * @param {Array<string>} params.destinationIds - Array of destination IDs
 * @param {string} params.stationId - Station ID
 * @param {number} params.budget - Budget amount
 * @param {number} params.peopleCount - Number of people
 * @returns {Promise} API response
 */
export const getCustomItinerary = async ({
  destinationIds,
  stationId,
  budget,
  peopleCount,
}) => {
  try {
    const requestBody = {
      destination_ids: destinationIds,
      station_id: stationId,
      budget,
      people_count: peopleCount,
    };

    console.log("[ItineraryService] Custom Itinerary request:", requestBody);

    const response = await apiClient.post(
      "/ai-distance/custom-itinerary",
      requestBody
    );

    console.log(
      "[ItineraryService] Custom Itinerary response:",
      response.data.recommendations
    );

    return response.data;
  } catch (error) {
    console.error("[ItineraryService] Error fetching custom itinerary:", error);
    throw error;
  }
};

/**
 * Get AI-powered itinerary recommendations
 * @param {Object} params - Request parameters
 * @param {string} params.stationId - Station ID (cityId)
 * @param {string} params.query - Natural language query describing the trip preferences
 * @param {number} params.budget - Budget amount
 * @param {number} params.peopleCount - Number of people
 * @returns {Promise} API response
 */
export const getAIItineraryRecommendations = async ({
  stationId,
  query,
  budget,
  peopleCount,
}) => {
  try {
    const requestBody = {
      station_id: stationId,
      query,
      budget,
      people_count: peopleCount,
    };

    console.log("[ItineraryService] AI Recommendations request:", requestBody);

    const response = await apiClient.post(
      "/ai-distance/recommendations",
      requestBody
    );

    console.log(
      "[ItineraryService] AI Recommendations response:",
      response.data
    );

    return response.data;
  } catch (error) {
    console.error(
      "[ItineraryService] Error fetching AI recommendations:",
      error
    );
    throw error;
  }
};

/**
 * Transform API response to component format
 * @param {Object} apiResponse - Response from API
 * @returns {Array} Transformed itinerary items
 */
export const transformItineraryResponse = (apiResponse) => {
  if (!apiResponse || !apiResponse.data || !apiResponse.data.recommendations) {
    return [];
  }

  const recommendations = apiResponse.data.recommendations;

  return recommendations.map((item) => {
    // Base structure
    const transformed = {
      id: item.id,
      type: item.type,
      day: item.day,
    };

    // Type-specific transformations
    switch (item.type) {
      case "place":
        return {
          ...transformed,
          destination_id: item.destination_id,
          name: item.name,
          category: item.category,
          rating: item.rating,
          openingHours: item.openingHours,
          priceRange: item.priceRange,
          estimatedCost: item.estimatedCost,
          address: item.address,
          latitude: item.latitude,
          longitude: item.longitude,
          image_url: item.image_url,
          transport_available: item.transport_available,
          reason: item.reason,
        };

      case "transport":
        return {
          ...transformed,
          transportType: item.transportType,
          route: item.route,
          estimatedCost: item.estimatedCost,
          isEnabled: item.isEnabled,
          reason: item.reason,
        };

      case "hotel":
        return {
          ...transformed,
          hotel_id: item.hotel_id,
          name: item.name,
          rating: item.rating,
          pricePerNight: item.pricePerNight,
          amenities: item.amenities,
          address: item.address,
          latitude: item.latitude,
          longitude: item.longitude,
          image_url: item.image_url,
          distance_km: item.distance_km,
          reason: item.reason,
        };

      case "day_divider":
        return {
          ...transformed,
          dayLabel: item.dayLabel,
        };

      default:
        return transformed;
    }
  });
};

/**
 * Get itinerary summary from API response
 * @param {Object} apiResponse - Response from API
 * @returns {Object} Summary information
 */
export const getItinerarySummary = (apiResponse) => {
  if (!apiResponse || !apiResponse.data) {
    return null;
  }

  return {
    analysis: apiResponse.data.analysis,
    routeOptimization: apiResponse.data.route_optimization,
    totalDistance: apiResponse.data.total_estimated_distance,
    totalCostPerPerson: apiResponse.data.total_estimated_cost_per_person,
    costBreakdown: apiResponse.data.cost_breakdown,
    referencePoint: apiResponse.data.reference_point,
  };
};

/**
 * Get itinerary by trip ID
 * @param {string} tripId - Trip ID
 * @returns {Promise} API response
 */
export const getItinerary = async (tripId) => {
  try {
    const response = await apiClient.get(`/itinerary/${tripId}`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

/**
 * Update itinerary item
 * @param {string} tripId - Trip ID
 * @param {string} itemId - Itinerary item ID
 * @param {Object} updates - Updated item data
 * @returns {Promise} API response
 */
export const updateItineraryItem = async (tripId, itemId, updates) => {
  try {
    const response = await apiClient.put(
      `/itinerary/${tripId}/items/${itemId}`,
      updates
    );
    return response.data;
  } catch (error) {
    throw error;
  }
};

/**
 * Add item to itinerary
 * @param {string} tripId - Trip ID
 * @param {Object} item - New itinerary item
 * @returns {Promise} API response
 */
export const addItineraryItem = async (tripId, item) => {
  try {
    const response = await apiClient.post(`/itinerary/${tripId}/items`, item);
    return response.data;
  } catch (error) {
    throw error;
  }
};

/**
 * Remove item from itinerary
 * @param {string} tripId - Trip ID
 * @param {string} itemId - Itinerary item ID
 * @returns {Promise} API response
 */
export const removeItineraryItem = async (tripId, itemId) => {
  try {
    const response = await apiClient.delete(
      `/itinerary/${tripId}/items/${itemId}`
    );
    return response.data;
  } catch (error) {
    throw error;
  }
};

/**
 * Reorder itinerary items
 * @param {string} tripId - Trip ID
 * @param {Array} itemIds - Array of item IDs in new order
 * @returns {Promise} API response
 */
export const reorderItinerary = async (tripId, itemIds) => {
  try {
    const response = await apiClient.put(`/itinerary/${tripId}/reorder`, {
      itemIds,
    });
    return response.data;
  } catch (error) {
    throw error;
  }
};
