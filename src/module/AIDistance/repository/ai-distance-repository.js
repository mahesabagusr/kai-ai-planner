import { prisma } from "@/helpers/db/prisma.js";
import HotelRepository from "../../Hotel/repository/hotel-repository.js";

export default class AIDistanceRepository {
  static async getAllHotels(filters = {}) {
    const { cityId, rating, maxPrice } = filters;
    const hotels = await HotelRepository.list({
      cityId,
      rating,
    });

    if (maxPrice) {
      return hotels.filter(hotel => hotel.price <= maxPrice);
    }

    return hotels;
  }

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

  static async getAllDestinations(filters = {}) {
    const where = {};

    if (filters.city_id) {
      where.city_id = filters.city_id;
    }

    if (filters.category && filters.category.length > 0) {
      where.category = {
        in: filters.category,
      };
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
