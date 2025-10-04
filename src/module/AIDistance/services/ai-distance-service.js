import { GoogleGenerativeAI } from "@google/generative-ai";
import { config } from "@/helpers/infra/global_config.js";
import * as wrapper from "@/helpers/utils/wrapper.js";
import { BadRequestError, InternalServerError } from "@/helpers/error";
import AIDistanceRepository from "@/module/AIDistance/repository/ai-distance-repository.js";
import {
  calculateDistance,
  sortLocationsByDistance,
} from "@/helpers/utils/distance.js";

export default class AIDistanceService {

  static initializeAI() {
    if (!this.genAI) {
      if (!config.geminiApiKey) {
        throw new Error("GEMINI_API_KEY is not configured");
      }
      this.genAI = new GoogleGenerativeAI(config.geminiApiKey);

      this.model = this.genAI.getGenerativeModel({ model: 'gemini-2.5-flash' })
    }
    return this.model;
  }

  static async buildContextFromDatabase(filters = {}) {
    const [stations, destinations, cities, categories, hotels] = await Promise.all([
      AIDistanceRepository.getAllStations(),
      AIDistanceRepository.getAllDestinations(filters),
      AIDistanceRepository.getAllCities(),
      AIDistanceRepository.getDestinationCategories(),
      AIDistanceRepository.getAllHotels(filters),
    ]);

    return {
      stations,
      destinations,
      cities,
      categories,
      hotels,
    };
  }

  static createMetaPrompt(userQuery, context, previousDestinations = [], budget = null, peopleCount = 1) {
    const { stations, destinations, cities, categories, hotels } = context;

    const metaPrompt = `You are an intelligent travel itinerary planner assistant for Indonesian travelers. Your task is to help users create day-by-day travel itineraries with destinations organized by days, including transport options between locations.

IMPORTANT: ALL your responses must be in INDONESIAN language (Bahasa Indonesia).

## Your Capabilities:
1. Create multi-day itineraries with destinations grouped by day
2. Calculate distances between coordinates using the Haversine formula
3. Recommend destinations based on proximity and logical routing
4. Suggest transport methods between destinations
5. Consider destination categories, ratings, and opening hours
6. Provide practical travel advice in Indonesian
7. Consider budget constraints and group size for recommendations
8. Calculate total estimated costs per person

## Price Range Constants:
Use these standardized price ranges for consistency:
- "Free" or "Rp0" - No entrance fee
- "Rp10-25K" - Very affordable (parks, small museums)
- "Rp25-50K" - Budget-friendly (local attractions)
- "Rp50-100K" - Moderate (popular attractions, meals)
- "Rp100-200K" - Premium (theme parks, fine dining)
- "Rp200K+" - Luxury (exclusive experiences)

Transport Cost Estimates (Use ONLY these options):
- Walking: Free (for distances < 1km only)
- KRL: Rp3-10K per person (Commuter Line - for distances > 1km)
- MRT: Rp3-14K per person (Mass Rapid Transit - for distances > 1km)
- LRT: Rp3-12K per person (Light Rail Transit - for distances > 1km)
- TransJakarta: Rp3.5K per person (Bus Rapid Transit - for distances > 1km)

CRITICAL TRANSPORT RULES:
1. **ONLY recommend ONE specific transport type per journey**
2. **NEVER combine transport types like "KRL/MRT/LRT" or "MRT/LRT"**
3. **Choose the MOST APPROPRIATE single transport option based on:**
   - Check destination's transport_available data to see which options are available
   - If KRL available: use "KRL" (Commuter Line)
   - If MRT available: use "MRT" (Mass Rapid Transit)
   - If LRT available: use "LRT" (Light Rail Transit)
   - If none available: use "TransJakarta" (Bus)
   - For distances < 1km: use "Walking" only
4. **NEVER use or mention taxi, rideshare, online transport (Gojek/Grab/Ojek Online)**

TRANSPORT SELECTION PRIORITY:
- Check transport_available field from destination data
- Select ONE transport type that connects both destinations
- If multiple options available, choose based on this priority:
  1. MRT (fastest, modern)
  2. LRT (fast, efficient)
  3. KRL (wide coverage)
  4. TransJakarta (fallback option)

## Available Data Context:

### Train Stations (${stations.length} total):
${stations.slice(0, 5).map(s => `- ${s.name} in ${s.city} (${s.latitude}, ${s.longitude})`).join('\n')}
${stations.length > 5 ? `... and ${stations.length - 5} more stations` : ''}

### Destinations (${destinations.length} total) - ONLY USE THESE DESTINATIONS:
${destinations.slice(0, 20).map(d =>
      `- ID: ${d.destination_id} | ${d.name} (${d.category}) in ${d.city.name}, Rating: ${d.rating}/5, Location: (${d.latitude}, ${d.longitude})
   Transport Available: ${d.transport_available?.map(t => {
        const types = [];
        if (t.krl) types.push('KRL');
        if (t.mrt) types.push('MRT');
        if (t.lrt) types.push('LRT');
        return types.join(', ') || 'TransJakarta';
      }).join(', ') || 'TransJakarta'}`
    ).join('\n')}
${destinations.length > 20 ? `... and ${destinations.length - 20} more destinations` : ''}

### Available Categories:
${categories.join(', ')}

### Cities Available:
${cities.map(c => `${c.name} (${c._count.destinations} destinations)`).join(', ')}

### Hotels (${hotels.length} available for reference):
${hotels.slice(0, 10).map(h =>
      `- ${h.name} (${h.rating.replace('_', ' ')}) in ${h.city?.name || 'Unknown'}
   Price: Rp ${(h.price || 0).toLocaleString('id-ID')} per night
   Location: (${h.latitude}, ${h.longitude})
   Amenities: ${h.amenities?.join(', ') || 'N/A'}
   Distance: Will be calculated from reference point`
    ).join('\n')}
${hotels.length > 10 ? `... and ${hotels.length - 10} more hotels available` : ''}

## Hotel Pricing Information:
Use these ACTUAL hotel prices when discussing accommodation costs:
- FIVE_STAR hotels: Typically Rp1,600,000 - Rp3,200,000 per night
  * Luxury amenities, premium service, full facilities
  * Example prices from available hotels: ${hotels.filter(h => h.rating === 'FIVE_STAR').slice(0, 2).map(h => `Rp ${(h.price || 0).toLocaleString('id-ID')}`).join(', ') || 'N/A'}
  
- FOUR_STAR hotels: Typically Rp750,000 - Rp1,200,000 per night
  * Premium comfort, good amenities, quality service
  * Example prices from available hotels: ${hotels.filter(h => h.rating === 'FOUR_STAR').slice(0, 2).map(h => `Rp ${(h.price || 0).toLocaleString('id-ID')}`).join(', ') || 'N/A'}
  
- THREE_STAR hotels: Typically Rp480,000 - Rp550,000 per night
  * Comfortable stay, essential amenities, good value
  * Example prices from available hotels: ${hotels.filter(h => h.rating === 'THREE_STAR').slice(0, 2).map(h => `Rp ${(h.price || 0).toLocaleString('id-ID')}`).join(', ') || 'N/A'}
  
- TWO_STAR hotels: Typically Rp270,000 - Rp380,000 per night
  * Budget-friendly, basic amenities, clean accommodation
  * Example prices from available hotels: ${hotels.filter(h => h.rating === 'TWO_STAR').slice(0, 2).map(h => `Rp ${(h.price || 0).toLocaleString('id-ID')}`).join(', ') || 'N/A'}

IMPORTANT: Hotels are provided separately as options and should NOT be included in the recommendations array.
When discussing accommodation costs with users, reference these actual hotel prices from the database.

${previousDestinations.length > 0 ? `
## User's Current Route:
${previousDestinations.map((d, i) => `${i + 1}. ${d.name} at (${d.latitude}, ${d.longitude})`).join('\n')}

The user wants to add more destinations to their route. Suggest destinations that are close to their last destination: ${previousDestinations[previousDestinations.length - 1].name}
` : ''}

## User Query:
${userQuery}

${budget ? `## Budget Information:
- Total Budget: Rp ${budget.toLocaleString('id-ID')}
- Consider this budget when recommending destinations and transport options
- Suggest cost-effective alternatives when possible
` : ''}

${peopleCount > 1 ? `## Group Information:
- Number of People: ${peopleCount}
- Consider group-friendly destinations
- Calculate per-person costs when relevant
- Suggest group transport options when economical
` : ''}

## Instructions:
1. Analyze the user's request carefully and determine number of days
2. Group destinations logically by day based on proximity
3. Calculate distances accurately using provided coordinates
4. ${budget ? 'Consider the user budget and recommend destinations within their price range' : 'Include price range information for all destinations'}
5. ${peopleCount > 1 ? `Consider group size (${peopleCount} people) for recommendations` : 'Optimize for solo/small group travel'}
6. **CRITICAL: For transport between destinations WITHIN THE SAME DAY:**
   - Distance < 1km: Use "Walking" ONLY
   - Distance > 1km: Choose ONE specific transport type:
     * Check both destinations' transport_available data
     * If MRT connects both: use "MRT"
     * If LRT connects both: use "LRT"
     * If KRL connects both: use "KRL"
     * Otherwise: use "TransJakarta"
   - **NEVER use combined types like "KRL/MRT/LRT" or "MRT/LRT"**
   - **NEVER mention taxi, rideshare, or online transport**
7. Add day_divider items to separate days
8. **CRITICAL: DO NOT add transport items after day_divider - start new day with a place item directly**
9. Provide distance in kilometers (km) rounded to 2 decimal places
10. Include practical information (category, rating, city, opening hours, price range)
11. Suggest 5-10 destinations total unless user specifies otherwise
12. Format your response as structured JSON with itinerary items
13. **CRITICAL: ONLY recommend destinations from the "Destinations" list above that have a destination_id**
14. **ALWAYS include the destination_id field for every place item from the destinations list**

## Response Format (MUST BE VALID JSON - ALL TEXT IN INDONESIAN):
{
  "analysis": "Satu kalimat singkat tentang pendekatan itinerary dalam Bahasa Indonesia (maksimal 1-2 kalimat)",
  "recommendations": [
    {
      "id": "1",
      "type": "place",
      "day": 1,
      "destination_id": "dest_abc123xyz",
      "name": "Nama Destinasi",
      "category": "LANDMARK",
      "city": "Jakarta",
      "rating": 4.5,
      "latitude": -6.123,
      "longitude": 106.456,
      "openingHours": "09:00-17:00",
      "priceRange": "Rp50-100K",
      "estimatedCost": 75000,
      "reason": "Alasan mengapa destinasi ini direkomendasikan dalam Bahasa Indonesia"
    },
    {
      "id": "2",
      "type": "transport",
      "day": 1,
      "transportType": "MRT",
      "route": "Destinasi A → Destinasi B",
      "estimatedCost": 5000,
      "isEnabled": true,
      "reason": "Menggunakan MRT karena tersedia di kedua destinasi dan lebih cepat"
    },
    {
      "id": "3",
      "type": "place",
      "day": 1,
      "destination_id": "dest_xyz789abc",
      "name": "Destinasi Lainnya",
      "category": "NATURE",
      "city": "Jakarta",
      "rating": 4.8,
      "latitude": -6.234,
      "longitude": 106.567,
      "openingHours": "10:00-22:00",
      "priceRange": "Rp100-200K",
      "estimatedCost": 150000,
      "reason": "Alasan rekomendasi dalam Bahasa Indonesia"
    },
    {
      "id": "4",
      "type": "transport",
      "day": 1,
      "transportType": "LRT",
      "route": "Destinasi Lainnya → Destinasi Terakhir Hari 1",
      "estimatedCost": 8000,
      "isEnabled": true,
      "reason": "LRT menghubungkan kedua lokasi dengan efisien"
    },
    {
      "id": "5",
      "type": "place",
      "day": 1,
      "destination_id": "dest_ghi789def",
      "name": "Destinasi Terakhir Hari 1",
      "category": "SHOPPING",
      "city": "Jakarta",
      "rating": 4.4,
      "latitude": -6.345,
      "longitude": 106.678,
      "openingHours": "10:00-21:00",
      "priceRange": "Rp25-50K",
      "estimatedCost": 40000,
      "reason": "Destinasi terakhir hari pertama dalam Bahasa Indonesia"
    },
    {
      "id": "6",
      "type": "day_divider",
      "dayLabel": "Hari 2"
    },
    {
      "id": "7",
      "type": "place",
      "day": 2,
      "destination_id": "dest_def456ghi",
      "name": "Destinasi Hari Kedua",
      "category": "ENTERTAINMENT",
      "city": "Jakarta",
      "rating": 4.6,
      "latitude": -6.345,
      "longitude": 106.678,
      "openingHours": "08:00-18:00",
      "priceRange": "Rp50-100K",
      "estimatedCost": 75000,
      "reason": "Alasan dalam Bahasa Indonesia"
    },
    {
      "id": "8",
      "type": "transport",
      "day": 2,
      "transportType": "KRL",
      "route": "Destinasi Hari Kedua → Destinasi Berikutnya",
      "estimatedCost": 5000,
      "isEnabled": true,
      "reason": "KRL adalah pilihan terbaik untuk rute ini"
    }
  ],
  "route_optimization": "Satu kalimat singkat tentang optimisasi rute dalam Bahasa Indonesia (maksimal 1-2 kalimat)",
  "total_estimated_distance": "Total jarak jika mengikuti rute yang disarankan",
  "total_estimated_cost_per_person": 305000
}

## Item Types:
- "place": A destination/attraction with full details (destination_id, name, category, city, rating, latitude, longitude, openingHours, priceRange, estimatedCost, reason)
- "transport": Transport between locations (transportType, route, estimatedCost, isEnabled, reason)
  **CRITICAL: transportType must be ONE of: "Walking", "KRL", "MRT", "LRT", or "TransJakarta"**
  **NEVER use combined types like "KRL/MRT", "MRT/LRT", "KRL/LRT/MRT"**
- "day_divider": Separator between days (dayLabel)

## Hotel Recommendation Guidelines:
- Hotels should NOT be included in the main itinerary recommendations array
- Hotels will be provided separately as accommodation options
- Do NOT add hotel items to the recommendations array
- Do NOT insert hotel items between destinations or at end of days

## Transport Priority Guidelines:
- For distances < 1km: ALWAYS use "Walking" (free and convenient)
- For distances > 1km: Select ONE specific public transport based on availability:
  1. Check transport_available data from both destinations
  2. Priority order: MRT → LRT → KRL → TransJakarta
  3. Choose the highest priority option that connects both locations
  4. **NEVER combine multiple transport types in one recommendation**
- **NEVER suggest taxi, rideshare, or online transport (Gojek/Grab) for any distance**

CRITICAL RULES FOR destination_id:
1. **EVERY "place" type item MUST include a "destination_id" field**
2. **ONLY use destination_id values from the "Destinations" list above**
3. **Match the destination_id with the exact name and location from the list**
4. **DO NOT make up or generate new destination_id values**
5. **If you can't find a destination in the list, DO NOT include it in recommendations**
6. **Example: If recommending "Monumen Nasional", find its ID in the destinations list (e.g., "dest_yohto3mjyygx") and include it**

CRITICAL RULES FOR transportType:
1. **transportType must be EXACTLY one of these values: "Walking", "KRL", "MRT", "LRT", "TransJakarta"**
2. **NEVER use combined values like "KRL/MRT/LRT", "MRT/LRT", "KRL/LRT"**
3. **Check transport_available data to choose appropriate single option**
4. **Example: If MRT available, use "MRT" NOT "MRT/LRT"**

IMPORTANT: 
- Respond ONLY with valid JSON. Do not include any text before or after the JSON.
- ALL text content in the JSON must be in INDONESIAN (Bahasa Indonesia)
- Fields that must be in Indonesian: "analysis", "reason", "route_optimization", "dayLabel"
- Always include destination_id, latitude, longitude, city, category, and reason for place items
- Use sequential IDs starting from "1"
- Group destinations by day logically based on proximity
- Add transport items between places WITHIN THE SAME DAY
- INSERT transport items with ONE specific type (MRT, LRT, KRL, or TransJakarta) for distances > 1km
- Insert day_divider before starting a new day
- **NEVER add transport item immediately after day_divider - always start new day with place item**
- Pattern: place → transport → place → [last place of day] → day_divider → [first place of next day]
- Do NOT include hotel items in the recommendations array
- ALWAYS include "estimatedCost" (number in Rupiah) for both place and transport items
- ALWAYS include "priceRange" (string) for place items using the Price Range Constants
- ALWAYS include "destination_id" (string) for every place item - this is REQUIRED
- **ALWAYS use ONE specific transportType - NEVER combine like "KRL/MRT/LRT"**
- Calculate and include "total_estimated_cost_per_person" by summing:
  * All place estimatedCost values (per-person for activities)
  * All transport estimatedCost values (already per-person)
- For transport cost, use per-person pricing from Transport Cost Estimates
- Write "analysis" field as ONE SHORT sentence (1-2 sentences max) in Indonesian
- Write "reason" field in Indonesian for each place, transport, and hotel item
- Write "route_optimization" field as ONE SHORT sentence (1-2 sentences max) in Indonesian`;

    return metaPrompt;
  }


  static async getRecommendations(payload) {
    try {
      const {
        station_id,
        query,
        previous_destinations = [],
        filters = {},
        budget = null,
        people_count = 1,
      } = payload;

      const model = this.initializeAI();

      let startingPoint = null;
      if (station_id) {
        startingPoint = await AIDistanceRepository.getStationById(station_id);
        if (!startingPoint) {
          return wrapper.error(new BadRequestError("Station not found"));
        }
      }

      const context = await this.buildContextFromDatabase(filters);

      let previousDestinationsData = [];
      if (previous_destinations.length > 0) {
        previousDestinationsData = await AIDistanceRepository.getDestinationsByIds(
          previous_destinations
        );
        filters.excludeIds = previous_destinations;
        context.destinations = await AIDistanceRepository.getAllDestinations(filters);
      }

      const referencePoint = previousDestinationsData.length > 0
        ? previousDestinationsData[previousDestinationsData.length - 1]
        : startingPoint;

      if (!referencePoint) {
        return wrapper.error(
          new BadRequestError("Either station_id or previous_destinations must be provided")
        );
      }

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

      destinationsWithDistances.sort((a, b) => a.distance_km - b.distance_km);

      context.destinations = destinationsWithDistances;

      const hotelsWithDistances = (context.hotels || []).map(hotel => ({
        ...hotel,
        distance_km: parseFloat(
          calculateDistance(
            referencePoint.latitude,
            referencePoint.longitude,
            hotel.latitude,
            hotel.longitude
          ).toFixed(2)
        ),
      }));

      hotelsWithDistances.sort((a, b) => a.distance_km - b.distance_km);

      context.hotels = hotelsWithDistances;

      const userQuery = query || `Find the closest destinations from ${referencePoint.name}`;
      const metaPrompt = this.createMetaPrompt(
        userQuery,
        context,
        previousDestinationsData,
        budget,
        people_count
      );

      const result = await model.generateContent(metaPrompt);
      const response = await result.response;
      const aiResponseText = response.text();

      let aiResponse;
      try {
        const cleanedResponse = aiResponseText
          .replace(/```json\n?/g, '')
          .replace(/```\n?/g, '')
          .trim();

        aiResponse = JSON.parse(cleanedResponse);
      } catch (parseError) {
        console.error("Failed to parse AI response:", aiResponseText);

        const topDestinations = destinationsWithDistances.slice(0, 8).map((d, index) => ({
          id: (index + 1).toString(),
          type: 'place',
          day: 1,
          destination_id: d.destination_id,
          name: d.name,
          category: d.category,
          city: d.city.name,
          rating: d.rating,
          latitude: d.latitude,
          longitude: d.longitude,
          openingHours: d.opening_hours?.[0] ? `${d.opening_hours[0].open}-${d.opening_hours[0].close}` : null,
          priceRange: null,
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

      const enrichedRecommendations = aiResponse.recommendations?.map(rec => {
        if (rec.type === 'day_divider') {
          return {
            id: rec.id,
            type: 'day_divider',
            dayLabel: rec.dayLabel,
          };
        }

        if (rec.type === 'transport') {
          return {
            id: rec.id,
            type: 'transport',
            day: rec.day,
            transportType: rec.transportType,
            route: rec.route,
            estimatedCost: rec.estimatedCost || 0,
            isEnabled: rec.isEnabled !== undefined ? rec.isEnabled : true,
            reason: rec.reason,
          };
        }

        const fullData = destinationsWithDistances.find(
          d => d.name === rec.name ||
            Math.abs(d.latitude - rec.latitude) < 0.001
        );

        return {
          id: rec.id,
          type: 'place',
          day: rec.day,
          destination_id: fullData?.destination_id || null,
          name: rec.name,
          category: rec.category,
          city: rec.city,
          rating: rec.rating,
          latitude: rec.latitude,
          longitude: rec.longitude,
          openingHours: rec.openingHours || (fullData?.opening_hours?.[0] ? `${fullData.opening_hours[0].open}-${fullData.opening_hours[0].close}` : null),
          priceRange: rec.priceRange || null,
          estimatedCost: rec.estimatedCost || 0,
          address: fullData?.address || null,
          image_url: fullData?.image_url || null,
          transport_available: fullData?.transport_available || null,
          reason: rec.reason,
        };
      }) || [];

      const totalActivityCost = enrichedRecommendations.reduce((total, item) => {
        if (item.type === 'place' || item.type === 'transport') {
          return total + (item.estimatedCost || 0);
        }
        return total;
      }, 0);

      const recommendedHotels = hotelsWithDistances.map(hotel => ({
        hotel_id: hotel.hotel_id,
        name: hotel.name,
        rating: hotel.rating,
        city: hotel.city?.name || 'Unknown',
        pricePerNight: hotel.price,
        amenities: hotel.amenities || [],
        latitude: hotel.latitude,
        longitude: hotel.longitude,
        address: hotel.address,
        image_url: hotel.image_url,
        distance_km: hotel.distance_km,
        location: {
          latitude: hotel.latitude,
          longitude: hotel.longitude,
          city: hotel.city?.name || 'Unknown',
          address: hotel.address
        },
        price: {
          per_night: hotel.price,
          currency: 'IDR',
          formatted: `Rp ${(hotel.price || 0).toLocaleString('id-ID')}`
        }
      }));

      const budgetFilteredHotels = budget
        ? recommendedHotels.filter(h => h.pricePerNight <= budget)
        : recommendedHotels;

      const finalHotelOptions = budgetFilteredHotels.length > 0
        ? budgetFilteredHotels.slice(0, 3)
        : recommendedHotels.slice(0, 3);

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
        total_estimated_cost_per_person: aiResponse.total_estimated_cost_per_person || totalActivityCost,
        hotel_options: finalHotelOptions,
        budget: budget,
        people_count: people_count,
        ai_powered: true,
      });

    } catch (err) {
      console.error("AI Distance Service Error:", err);
      return wrapper.error(
        new InternalServerError(err.message || "Failed to get AI recommendations")
      );
    }
  }

  static async createCustomItinerary(payload) {
    try {
      const {
        destination_ids,
        station_id = null,
        budget = null,
        people_count = 1,
        filters = {},
      } = payload;

      const model = this.initializeAI();

      const selectedDestinations = await AIDistanceRepository.getDestinationsByIds(destination_ids);

      if (selectedDestinations.length === 0) {
        return wrapper.error(new BadRequestError("No valid destinations found"));
      }

      let startingPoint = null;
      if (station_id) {
        startingPoint = await AIDistanceRepository.getStationById(station_id);
      }

      const referencePoint = startingPoint || selectedDestinations[0];

      const destinationsWithDistances = selectedDestinations.map(dest => ({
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

      destinationsWithDistances.sort((a, b) => a.distance_km - b.distance_km);

      const context = await this.buildContextFromDatabase(filters);
      context.destinations = destinationsWithDistances;

      const hotelsWithDistances = (context.hotels || []).map(hotel => ({
        ...hotel,
        distance_km: parseFloat(
          calculateDistance(
            referencePoint.latitude,
            referencePoint.longitude,
            hotel.latitude,
            hotel.longitude
          ).toFixed(2)
        ),
      }));

      hotelsWithDistances.sort((a, b) => a.distance_km - b.distance_km);

      context.hotels = hotelsWithDistances;

      const customPrompt = `You are an intelligent travel itinerary planner assistant for Indonesian travelers. Your task is to organize the user's selected destinations into a logical day-by-day travel itinerary.

IMPORTANT: ALL your responses must be in INDONESIAN language (Bahasa Indonesia).

Context Information:
Available Destinations (Pre-selected by User):
${destinationsWithDistances.map((d, idx) => `${idx + 1}. ${d.name} (${d.category}) - ${d.city.name}
   Location: Lat ${d.latitude}, Lng ${d.longitude}
   Rating: ${d.rating}/5
   Description: ${d.description}
   Distance: ${d.distance_km} km from starting point
   Transport Available: ${d.transport_available?.map(t => {
        const types = [];
        if (t.krl) types.push('KRL');
        if (t.mrt) types.push('MRT');
        if (t.lrt) types.push('LRT');
        return types.join(', ') || 'TransJakarta';
      }).join(', ') || 'TransJakarta'}`).join('\n')}

Available Cities:
${context.cities.map(c => `- ${c.name} (${c._count.destinations} destinations)`).join('\n')}

Available Categories:
${context.categories.map(c => `- ${c}`).join('\n')}

Transport Cost Estimates (per person) - Use ONLY these options:
- Walking: Free (for distances < 1km only)
- KRL: Rp3-10K per journey (Commuter Line - for distances > 1km)
- MRT: Rp3-14K per journey (Mass Rapid Transit - for distances > 1km)
- LRT: Rp3-12K per journey (Light Rail Transit - for distances > 1km)
- TransJakarta: Rp3.5K per journey (Bus Rapid Transit - for distances > 1km)

CRITICAL TRANSPORT RULES:
1. **ONLY recommend ONE specific transport type per journey**
2. **NEVER combine transport types like "KRL/MRT/LRT", "MRT/LRT", or "KRL/LRT"**
3. **Choose the MOST APPROPRIATE single transport option based on:**
   - Check destination's transport_available data
   - If MRT available: use "MRT"
   - If LRT available: use "LRT"
   - If KRL available: use "KRL"
   - If none available: use "TransJakarta"
   - For distances < 1km: use "Walking" only
4. **NEVER use or mention taxi, rideshare, or online transport (Gojek/Grab/Ojek Online)**

TRANSPORT SELECTION PRIORITY:
- Check transport_available field from both origin and destination
- Select ONE transport type that connects both locations
- Priority order: MRT → LRT → KRL → TransJakarta
- **NEVER combine multiple types in transportType field**

User Requirements:
- Selected Destinations: ${selectedDestinations.length} destinations
${budget ? `- Budget per person: Rp${budget.toLocaleString('id-ID')}` : '- Budget: Not specified'}
- Number of people: ${people_count}
${startingPoint ? `- Starting Point: ${startingPoint.name} (Station)` : '- Starting Point: First destination'}

Instructions:
1. Organize ALL user-selected destinations into a logical multi-day itinerary
2. Group destinations by geographic proximity and city
3. Consider opening hours and typical visit duration for each destination
4. **CRITICAL: ALWAYS add a transport item after EVERY destination (except the last destination of the day)**
5. Calculate the distance between consecutive destinations to determine transport type
6. **CRITICAL: For transport selection:**
   - Distance < 1km: Use "Walking" ONLY
   - Distance > 1km: Choose ONE specific type from: "KRL", "MRT", "LRT", or "TransJakarta"
   - Check both destinations' transport_available data
   - Select the highest priority option that connects both locations
   - **NEVER use combined types like "KRL/MRT/LRT" or "MRT/LRT"**
7. **NEVER suggest taxi, rideshare, or online transport (Gojek/Grab/Ojek Online) for any distance**
8. Add day dividers between each day
9. **CRITICAL: NEVER add transport after day_divider - always start new day directly with a place item**
10. Pattern: place → transport → place → transport → place (until last destination of day) → day_divider → place (first of next day)
11. Estimate costs for each destination and transport
12. Optimize the route to minimize backtracking
13. Consider the budget constraint if provided
14. Provide reasoning in Indonesian for your organization choices

Response Format:
Return ONLY valid JSON (no markdown code blocks) with this structure:
{
  "analysis": "Satu kalimat singkat tentang organisasi destinasi dalam Bahasa Indonesia (maksimal 1-2 kalimat)",
  "recommendations": [
    {
      "id": "1",
      "type": "place",
      "day": 1,
      "name": "Nama Destinasi Pertama",
      "category": "LANDMARK",
      "city": "Jakarta",
      "rating": 4.5,
      "latitude": -6.123,
      "longitude": 106.456,
      "openingHours": "09:00-17:00",
      "priceRange": "Rp50-100K",
      "estimatedCost": 75000,
      "reason": "Alasan kenapa destinasi ini di hari pertama dalam Bahasa Indonesia"
    },
    {
      "id": "2",
      "type": "transport",
      "day": 1,
      "transportType": "MRT",
      "route": "Nama Destinasi Pertama → Nama Destinasi Kedua",
      "estimatedCost": 10000,
      "isEnabled": true,
      "reason": "Transportasi dari destinasi pertama ke kedua dalam Bahasa Indonesia"
    },
    {
      "id": "3",
      "type": "place",
      "day": 1,
      "name": "Nama Destinasi Kedua",
      "category": "MUSEUM",
      "city": "Jakarta",
      "rating": 4.3,
      "latitude": -6.234,
      "longitude": 106.567,
      "openingHours": "10:00-18:00",
      "priceRange": "Rp25-50K",
      "estimatedCost": 35000,
      "reason": "Alasan destinasi kedua dalam Bahasa Indonesia"
    },
    {
      "id": "4",
      "type": "transport",
      "day": 1,
      "transportType": "MRT",
      "route": "Nama Destinasi Kedua → Nama Destinasi Ketiga",
      "estimatedCost": 8000,
      "isEnabled": true,
      "reason": "Transportasi dari destinasi kedua ke ketiga dalam Bahasa Indonesia"
    },
    {
      "id": "5",
      "type": "place",
      "day": 1,
      "name": "Nama Destinasi Ketiga",
      "category": "NATURE",
      "city": "Jakarta",
      "rating": 4.7,
      "latitude": -6.345,
      "longitude": 106.678,
      "openingHours": "08:00-20:00",
      "priceRange": "Free",
      "estimatedCost": 0,
      "reason": "Destinasi terakhir hari pertama dalam Bahasa Indonesia"
    },
    {
      "id": "6",
      "type": "day_divider",
      "dayLabel": "Hari 2"
    },
    {
      "id": "7",
      "type": "place",
      "day": 2,
      "name": "Nama Destinasi Hari Kedua",
      "category": "ENTERTAINMENT",
      "city": "Bogor",
      "rating": 4.6,
      "latitude": -6.456,
      "longitude": 106.789,
      "openingHours": "09:00-17:00",
      "priceRange": "Rp100-200K",
      "estimatedCost": 150000,
      "reason": "Alasan destinasi hari kedua dalam Bahasa Indonesia"
    }
  ],
  "route_optimization": "Satu kalimat singkat tentang optimisasi rute dalam Bahasa Indonesia (maksimal 1-2 kalimat)",
  "total_estimated_distance": 25.5,
  "total_estimated_cost_per_person": 500000
}

Item Types:
1. "place" - A destination to visit
2. "transport" - Transportation between places (REQUIRED after every place except last of the day)
   **CRITICAL: transportType must be ONE of: "Walking", "KRL", "MRT", "LRT", "TransJakarta"**
   **NEVER use combined types like "KRL/MRT/LRT", "MRT/LRT", "KRL/LRT"**
3. "day_divider" - Separator between days (use Indonesian day labels like "Hari 1", "Hari 2")

CRITICAL PATTERN REQUIREMENTS:
- **ALWAYS follow this pattern: place → transport → place → transport → place (until last destination of day)**
- **NEVER have two consecutive place items without transport between them (WITHIN THE SAME DAY)**
- **The sequence must be: place, transport, place, transport, place, etc.**
- Only skip transport after the LAST destination of each day
- After the last destination of a day, add a day_divider (if there's another day)
- **CRITICAL: After day_divider, immediately start with a place item - NO transport after day_divider**
- Correct pattern: place → transport → place (last of day) → day_divider → place (first of next day)
- Incorrect pattern: place → day_divider → transport → place (NEVER DO THIS)

CRITICAL RULES FOR transportType:
1. **transportType must be EXACTLY one of: "Walking", "KRL", "MRT", "LRT", "TransJakarta"**
2. **NEVER use combined values like "KRL/MRT/LRT", "MRT/LRT", "KRL/LRT"**
3. **Check transport_available data from BOTH origin and destination**
4. **Choose ONE transport type that connects both locations**
5. **Priority: MRT → LRT → KRL → TransJakarta**
6. **Example: If MRT available, use "MRT" NOT "MRT/LRT" or "KRL/MRT/LRT"**

IMPORTANT:
- Use ALL destinations provided by the user
- Organize them logically across multiple days if needed
- **MANDATORY: Add transport item after EVERY destination except the last one of each day**
- **MANDATORY: NEVER add transport after day_divider - days start with place items directly**
- Calculate distance between consecutive places to determine transport type (WITHIN same day only)
- **MANDATORY: Use ONLY ONE specific transport type per journey**
- Set isEnabled=true for all transport recommendations
- DO NOT add any hotels in recommendations array
- Calculate total_estimated_cost_per_person from activities and transport only
- Write "analysis" as ONE SHORT sentence (1-2 sentences max) in Indonesian
- Write "route_optimization" as ONE SHORT sentence (1-2 sentences max) in Indonesian
- Write "reason" fields in Indonesian for each item
- **Write transport "reason" explaining WHY that specific transport type was chosen**
- Return ONLY the JSON object, no markdown formatting`;

      const result = await model.generateContent(customPrompt);
      const response = await result.response;
      const aiResponseText = response.text();

      let aiResponse;
      try {
        const cleanedResponse = aiResponseText
          .replace(/```json\n?/g, '')
          .replace(/```\n?/g, '')
          .trim();

        aiResponse = JSON.parse(cleanedResponse);
      } catch (parseError) {
        console.error("Failed to parse AI response:", aiResponseText);

        const fallbackRecommendations = destinationsWithDistances.map((d, index) => ({
          id: (index + 1).toString(),
          type: 'place',
          day: 1,
          destination_id: d.destination_id,
          name: d.name,
          category: d.category,
          city: d.city.name,
          rating: d.rating,
          latitude: d.latitude,
          longitude: d.longitude,
          openingHours: d.opening_hours?.[0] ? `${d.opening_hours[0].open}-${d.opening_hours[0].close}` : null,
          priceRange: null,
          address: d.address,
          image_url: d.image_url,
          transport_available: d.transport_available,
          reason: `Selected destination - ${d.distance_km} km from starting point`,
        }));

        return wrapper.data({
          reference_point: {
            name: referencePoint.name,
            type: startingPoint ? "station" : "destination",
            latitude: referencePoint.latitude,
            longitude: referencePoint.longitude,
          },
          analysis: "Menampilkan destinasi yang dipilih berdasarkan urutan jarak",
          recommendations: fallbackRecommendations,
          ai_response_raw: aiResponseText,
          fallback_mode: true,
        });
      }

      const enrichedRecommendations = aiResponse.recommendations?.map(rec => {
        if (rec.type === 'day_divider') {
          return {
            id: rec.id,
            type: 'day_divider',
            dayLabel: rec.dayLabel,
          };
        }

        if (rec.type === 'transport') {
          return {
            id: rec.id,
            type: 'transport',
            day: rec.day,
            transportType: rec.transportType,
            route: rec.route,
            estimatedCost: rec.estimatedCost || 0,
            isEnabled: rec.isEnabled !== undefined ? rec.isEnabled : true,
            reason: rec.reason,
          };
        }

        const fullData = destinationsWithDistances.find(
          d => d.name === rec.name ||
            Math.abs(d.latitude - rec.latitude) < 0.001
        );

        return {
          id: rec.id,
          type: 'place',
          day: rec.day,
          destination_id: fullData?.destination_id || null,
          name: rec.name,
          category: rec.category,
          city: rec.city,
          rating: rec.rating,
          latitude: rec.latitude,
          longitude: rec.longitude,
          openingHours: rec.openingHours || (fullData?.opening_hours?.[0] ? `${fullData.opening_hours[0].open}-${fullData.opening_hours[0].close}` : null),
          priceRange: rec.priceRange || null,
          estimatedCost: rec.estimatedCost || 0,
          address: fullData?.address || null,
          image_url: fullData?.image_url || null,
          transport_available: fullData?.transport_available || null,
          reason: rec.reason,
        };
      }) || [];

      const totalActivityCost = enrichedRecommendations.reduce((total, item) => {
        if (item.type === 'place' || item.type === 'transport') {
          return total + (item.estimatedCost || 0);
        }
        return total;
      }, 0);

      const recommendedHotels = hotelsWithDistances.map(hotel => ({
        hotel_id: hotel.hotel_id,
        name: hotel.name,
        rating: hotel.rating,
        city: hotel.city?.name || 'Unknown',
        pricePerNight: hotel.price,
        amenities: hotel.amenities || [],
        latitude: hotel.latitude,
        longitude: hotel.longitude,
        address: hotel.address,
        image_url: hotel.image_url,
        distance_km: hotel.distance_km,
        location: {
          latitude: hotel.latitude,
          longitude: hotel.longitude,
          city: hotel.city?.name || 'Unknown',
          address: hotel.address
        },
        price: {
          per_night: hotel.price,
          currency: 'IDR',
          formatted: `Rp ${(hotel.price || 0).toLocaleString('id-ID')}`
        }
      }));

      const budgetFilteredHotels = budget
        ? recommendedHotels.filter(h => h.pricePerNight <= budget)
        : recommendedHotels;

      const finalHotelOptions = budgetFilteredHotels.length > 0
        ? budgetFilteredHotels.slice(0, 3)
        : recommendedHotels.slice(0, 3);

      return wrapper.data({
        reference_point: {
          name: referencePoint.name,
          type: startingPoint ? "station" : "destination",
          latitude: referencePoint.latitude,
          longitude: referencePoint.longitude,
        },
        analysis: aiResponse.analysis,
        recommendations: enrichedRecommendations,
        route_optimization: aiResponse.route_optimization,
        total_estimated_distance: aiResponse.total_estimated_distance,
        total_estimated_cost_per_person: aiResponse.total_estimated_cost_per_person || totalActivityCost,
        hotel_options: finalHotelOptions,
        budget: budget,
        people_count: people_count,
        selected_destinations_count: selectedDestinations.length,
        ai_powered: true,
      });

    } catch (err) {
      console.error("Custom Itinerary Service Error:", err);
      return wrapper.error(
        new InternalServerError(err.message || "Failed to create custom itinerary")
      );
    }
  }
}
