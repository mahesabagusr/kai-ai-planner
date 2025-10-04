import { prisma } from '@/helpers/db/prisma.js';
import { generateId } from '@/helpers/utils/id-generator.js';

export default class TripRepository {
  static async create(data) {
    return prisma.trip.create({
      data: {
        trip_id: generateId.trip(),
        ...data
      }
    });
  }
  static async findById(id) {
    return prisma.trip.findUnique({
      where: { trip_id: id },
      include: {
        destinations: {
          include: {
            destination: {
              include: {
                city: true
              }
            }
          }
        },
        hotels: {
          include: {
            hotel: {
              include: {
                city: true
              }
            }
          }
        },
        user: {
          select: {
            user_id: true,
            email: true,
            first_name: true,
            last_name: true,
          }
        },
      }
    });
  }

  static async findByUserId(user_id) {
    return prisma.trip.findMany({
      where: { user_id },
      include: {
        destinations: {
          include: {
            destination: {
              include: {
                city: true
              }
            }
          }
        },
        hotels: {
          include: {
            hotel: {
              include: {
                city: true
              }
            }
          }
        },
      },
      orderBy: { created_at: 'desc' }
    });
  }

  static async list(filters = {}) {
    const { userId } = filters;
    return prisma.trip.findMany({
      where: userId ? { user_id: userId } : {},
      include: {
        destinations: { include: { destination: true } },
        hotels: { include: { hotel: true } },
      },
      orderBy: { created_at: 'desc' }
    });
  }
  static async update(id, data) { return prisma.trip.update({ where: { trip_id: id }, data }); }
  static async delete(id) { return prisma.trip.delete({ where: { trip_id: id } }); }

  static async addDestination(data) { return prisma.tripDestination.create({ data }); }
  static async updateDestination(trip_id, destination_id, data) { return prisma.tripDestination.update({ where: { trip_id_destination_id: { trip_id, destination_id } }, data }); }
  static async removeDestination(trip_id, destination_id) { return prisma.tripDestination.delete({ where: { trip_id_destination_id: { trip_id, destination_id } } }); }

  static async addHotel(data) { return prisma.tripHotel.create({ data }); }
  static async removeHotel(trip_id, hotel_id, check_in) { return prisma.tripHotel.delete({ where: { trip_id_hotel_id_check_in: { trip_id, hotel_id, check_in } } }); }

  static async saveAIItinerary(tripData, destinationIds, hotelData) {
    return prisma.$transaction(async (tx) => {
      const trip = await tx.trip.create({
        data: {
          trip_id: generateId.trip(),
          ...tripData,
        },
      });

      if (destinationIds && destinationIds.length > 0) {
        await tx.tripDestination.createMany({
          data: destinationIds.map(dest_id => ({
            trip_id: trip.trip_id,
            destination_id: dest_id,
          })),
        });
      }

      if (hotelData && hotelData.length > 0) {
        await tx.tripHotel.createMany({
          data: hotelData.map(hotel => ({
            trip_id: trip.trip_id,
            ...hotel,
          })),
        });
      }

      return tx.trip.findUnique({
        where: { trip_id: trip.trip_id },
        include: {
          destinations: { include: { destination: true } },
          hotels: { include: { hotel: true } },
          user: { select: { user_id: true, email: true, first_name: true, last_name: true } },
        },
      });
    });
  }
}
