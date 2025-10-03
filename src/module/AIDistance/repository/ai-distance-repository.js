import { prisma } from "@/helpers/db/prisma.js";

export default class AIDistanceRepository {
  /**
   * Get all train stations with location data
   */
  static async getAllStations() {
    return prisma.trainStation.findMany({
      select: {
        station_id: true,
        name: true,
        city: true,
        latitude: true,
        longitude: true,
      },
    });
  }

  /**
   * Get a single train station by ID
   */
  static async getStationById(stationId) {
    return prisma.trainStation.findUnique({
      where: { station_id: stationId },
      select: {
        station_id: true,
        name: true,
        city: true,
        latitude: true,
        longitude: true,
      },
    });
  }

  /**
   * Get all destinations with location data
   * @param {Object} filters - Optional filters (city_id, category, etc.)
   */
  static async getAllDestinations(filters = {}) {
    const where = {};

    if (filters.city_id) {
      where.city_id = filters.city_id;
    }

    if (filters.category) {
      where.category = filters.category;
    }

    if (filters.excludeIds && filters.excludeIds.length > 0) {
      where.destination_id = {
        notIn: filters.excludeIds,
      };
    }

    return prisma.destination.findMany({
      where,
      select: {
        destination_id: true,
        name: true,
        description: true,
        address: true,
        latitude: true,
        longitude: true,
        rating: true,
        category: true,
        transport_available: true,
        image_url: true,
        city: {
          select: {
            city_id: true,
            name: true,
          },
        },
        opening_hours: {
          select: {
            open: true,
            close: true,
          },
        },
      },
      orderBy: {
        rating: 'desc',
      },
    });
  }

  /**
   * Get destinations by IDs
   */
  static async getDestinationsByIds(destinationIds) {
    return prisma.destination.findMany({
      where: {
        destination_id: {
          in: destinationIds,
        },
      },
      select: {
        destination_id: true,
        name: true,
        description: true,
        address: true,
        latitude: true,
        longitude: true,
        rating: true,
        category: true,
        transport_available: true,
        image_url: true,
        city: {
          select: {
            city_id: true,
            name: true,
          },
        },
      },
    });
  }

  /**
   * Get all cities with their destinations count
   */
  static async getAllCities() {
    return prisma.city.findMany({
      select: {
        city_id: true,
        name: true,
        _count: {
          select: {
            destinations: true,
          },
        },
      },
    });
  }

  /**
   * Get destination categories available
   */
  static async getDestinationCategories() {
    const destinations = await prisma.destination.findMany({
      select: {
        category: true,
      },
      distinct: ['category'],
    });

    return destinations.map(d => d.category);
  }
}
