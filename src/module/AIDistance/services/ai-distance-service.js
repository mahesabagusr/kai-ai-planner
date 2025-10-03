import { GoogleGenerativeAI } from "@google/generative-ai";
import { config } from "@/helpers/infra/global_config.js";
import * as wrapper from "@/helpers/utils/wrapper.js";
import { BadRequestError, InternalServerError } from "@/helpers/error";
import AIDistanceRepository from "@/module/AIDistance/repository/ai-distance-repository.js";
import {
  calculateDistance,
  sortLocationsByDistance,
  findClosestLocation,
} from "@/helpers/utils/distance.js";

export default class AIDistanceService {
  static genAI = null;
  static model = null;

  /**
   * Initialize Gemini AI
   */
  static initializeAI() {
    if (!this.genAI) {
      if (!config.geminiApiKey) {
        throw new Error("GEMINI_API_KEY is not configured");
      }
      this.genAI = new GoogleGenerativeAI(config.geminiApiKey);
      // Use the correct model name - gemini-pro is stable and widely available
      this.model = this.genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
    }
    return this.model;
  }

  /**
   * Build context from database (RAG - Retrieval)
   */
  static async buildContextFromDatabase(filters = {}) {
    const [stations, destinations, cities, categories] = await Promise.all([
      AIDistanceRepository.getAllStations(),
      AIDistanceRepository.getAllDestinations(filters),
      AIDistanceRepository.getAllCities(),
      AIDistanceRepository.getDestinationCategories(),
    ]);

    return {
      stations,
      destinations,
      cities,
      categories,
    };
  }

  /**
   * Create meta prompt for AI to understand the task
   */
  static createMetaPrompt(userQuery, context, previousDestinations = []) {
    const { stations, destinations, cities, categories } = context;

    const metaPrompt = `You are an intelligent travel route planner assistant. Your task is to help users find the shortest distances from train stations to destinations and suggest optimal travel routes.

## Your Capabilities:
1. Calculate distances between coordinates using the Haversine formula
2. Recommend destinations based on proximity
3. Suggest sequential destinations that minimize travel distance
4. Consider destination categories and ratings
5. Provide practical travel advice

## Available Data Context:

### Train Stations (${stations.length} total):
${stations.slice(0, 5).map(s => `- ${s.name} in ${s.city} (${s.latitude}, ${s.longitude})`).join('\n')}
${stations.length > 5 ? `... and ${stations.length - 5} more stations` : ''}

### Destinations (${destinations.length} total):
${destinations.slice(0, 10).map(d =>
      `- ${d.name} (${d.category}) in ${d.city.name}, Rating: ${d.rating}/5, Location: (${d.latitude}, ${d.longitude})`
    ).join('\n')}
${destinations.length > 10 ? `... and ${destinations.length - 10} more destinations` : ''}

### Available Categories:
${categories.join(', ')}

### Cities Available:
${cities.map(c => `${c.name} (${c._count.destinations} destinations)`).join(', ')}

${previousDestinations.length > 0 ? `
## User's Current Route:
${previousDestinations.map((d, i) => `${i + 1}. ${d.name} at (${d.latitude}, ${d.longitude})`).join('\n')}

The user wants to add more destinations to their route. Suggest destinations that are close to their last destination: ${previousDestinations[previousDestinations.length - 1].name}
` : ''}

## User Query:
${userQuery}

## Instructions:
1. Analyze the user's request carefully
2. Calculate distances accurately using provided coordinates
3. Return recommendations with the SHORTEST distances first
4. Consider the context of previously selected destinations if any
5. Provide distance in kilometers (km) rounded to 2 decimal places
6. Include practical information (category, rating, city)
7. Suggest 5-10 best options unless user specifies otherwise
8. Format your response as structured JSON

## Response Format (MUST BE VALID JSON):
{
  "analysis": "Brief analysis of the request and approach",
  "recommendations": [
    {
      "name": "Destination Name",
      "category": "Category",
      "city": "City Name",
      "rating": 4.5,
      "distance_km": 2.34,
      "latitude": -6.123,
      "longitude": 106.456,
      "reason": "Why this destination is recommended"
    }
  ],
  "route_optimization": "If multiple destinations, suggest optimal order",
  "total_estimated_distance": "Total distance if following suggested route"
}

IMPORTANT: Respond ONLY with valid JSON. Do not include any text before or after the JSON.`;

    return metaPrompt;
  }

  /**
   * Main service: Get AI-powered destination recommendations
   */
  static async getRecommendations(payload) {
    try {
      const {
        station_id,
        query,
        previous_destinations = [],
        filters = {},
      } = payload;

      // Initialize AI
      const model = this.initializeAI();

      // Get station information
      let startingPoint = null;
      if (station_id) {
        startingPoint = await AIDistanceRepository.getStationById(station_id);
        if (!startingPoint) {
          return wrapper.error(new BadRequestError("Station not found"));
        }
      }

      // Build RAG context from database
      const context = await this.buildContextFromDatabase(filters);

      // Get previous destinations data if IDs provided
      let previousDestinationsData = [];
      if (previous_destinations.length > 0) {
        previousDestinationsData = await AIDistanceRepository.getDestinationsByIds(
          previous_destinations
        );
        // Exclude these from recommendations
        filters.excludeIds = previous_destinations;
        context.destinations = await AIDistanceRepository.getAllDestinations(filters);
      }

      // Determine the reference point for distance calculation
      const referencePoint = previousDestinationsData.length > 0
        ? previousDestinationsData[previousDestinationsData.length - 1]
        : startingPoint;

      if (!referencePoint) {
        return wrapper.error(
          new BadRequestError("Either station_id or previous_destinations must be provided")
        );
      }

      // Calculate actual distances for all destinations
      const destinationsWithDistances = context.destinations.map(dest => ({
        ...dest,
        distance_km: parseFloat(
          calculateDistance(
            referencePoint.latitude,
            referencePoint.longitude,
            dest.latitude,
            dest.longitude
          ).toFixed(2)
        ),
      }));

      // Sort by distance
      destinationsWithDistances.sort((a, b) => a.distance_km - b.distance_km);

      // Update context with calculated distances
      context.destinations = destinationsWithDistances;

      // Create meta prompt with context
      const userQuery = query || `Find the closest destinations from ${referencePoint.name}`;
      const metaPrompt = this.createMetaPrompt(
        userQuery,
        context,
        previousDestinationsData
      );

      // Generate AI response
      const result = await model.generateContent(metaPrompt);
      const response = await result.response;
      const aiResponseText = response.text();

      // Parse AI response
      let aiResponse;
      try {
        // Clean the response - remove markdown code blocks if present
        const cleanedResponse = aiResponseText
          .replace(/```json\n?/g, '')
          .replace(/```\n?/g, '')
          .trim();

        aiResponse = JSON.parse(cleanedResponse);
      } catch (parseError) {
        console.error("Failed to parse AI response:", aiResponseText);

        // Fallback: Return top closest destinations
        const topDestinations = destinationsWithDistances.slice(0, 8).map(d => ({
          destination_id: d.destination_id,
          name: d.name,
          category: d.category,
          city: d.city.name,
          rating: d.rating,
          distance_km: d.distance_km,
          latitude: d.latitude,
          longitude: d.longitude,
          address: d.address,
          image_url: d.image_url,
          transport_available: d.transport_available,
          reason: `Located ${d.distance_km} km from ${referencePoint.name}`,
        }));

        return wrapper.data({
          reference_point: {
            name: referencePoint.name,
            type: startingPoint ? "station" : "destination",
            latitude: referencePoint.latitude,
            longitude: referencePoint.longitude,
          },
          analysis: "Showing closest destinations based on calculated distances",
          recommendations: topDestinations,
          ai_response_raw: aiResponseText,
          fallback_mode: true,
        });
      }

      // Enrich AI recommendations with full data
      const enrichedRecommendations = aiResponse.recommendations?.map(rec => {
        const fullData = destinationsWithDistances.find(
          d => d.name === rec.name ||
            Math.abs(d.latitude - rec.latitude) < 0.001
        );

        return {
          destination_id: fullData?.destination_id || null,
          name: rec.name,
          category: rec.category,
          city: rec.city,
          rating: rec.rating,
          distance_km: rec.distance_km,
          latitude: rec.latitude,
          longitude: rec.longitude,
          address: fullData?.address || "N/A",
          image_url: fullData?.image_url || null,
          transport_available: fullData?.transport_available || false,
          opening_hours: fullData?.opening_hours || null,
          reason: rec.reason,
        };
      }) || [];

      return wrapper.data({
        reference_point: {
          name: referencePoint.name,
          type: startingPoint ? "station" : "destination",
          latitude: referencePoint.latitude,
          longitude: referencePoint.longitude,
        },
        query: userQuery,
        analysis: aiResponse.analysis,
        recommendations: enrichedRecommendations,
        route_optimization: aiResponse.route_optimization,
        total_estimated_distance: aiResponse.total_estimated_distance,
        ai_powered: true,
      });

    } catch (err) {
      console.error("AI Distance Service Error:", err);
      return wrapper.error(
        new InternalServerError(err.message || "Failed to get AI recommendations")
      );
    }
  }

  /**
   * Simple distance calculation without AI (fallback)
   */
  static async getSimpleDistance(payload) {
    try {
      const { station_id, destination_ids, limit = 10 } = payload;

      // Get station
      const station = await AIDistanceRepository.getStationById(station_id);
      if (!station) {
        return wrapper.error(new BadRequestError("Station not found"));
      }

      // Get destinations
      let destinations;
      if (destination_ids && destination_ids.length > 0) {
        destinations = await AIDistanceRepository.getDestinationsByIds(destination_ids);
      } else {
        destinations = await AIDistanceRepository.getAllDestinations();
      }

      // Calculate distances
      const destinationsWithDistance = sortLocationsByDistance(station, destinations)
        .slice(0, limit)
        .map(d => ({
          destination_id: d.destination_id,
          name: d.name,
          category: d.category,
          city: d.city.name,
          rating: d.rating,
          distance_km: d.distance,
          latitude: d.latitude,
          longitude: d.longitude,
          address: d.address,
          image_url: d.image_url,
        }));

      return wrapper.data({
        station: {
          station_id: station.station_id,
          name: station.name,
          city: station.city,
        },
        destinations: destinationsWithDistance,
        total_found: destinationsWithDistance.length,
      });

    } catch (err) {
      console.error("Simple Distance Error:", err);
      return wrapper.error(new InternalServerError(err.message));
    }
  }
}
