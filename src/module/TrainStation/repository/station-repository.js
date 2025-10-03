import { prisma } from '@/helpers/db/prisma.js';
import { generateId } from '@/helpers/utils/id-generator.js';

export default class StationRepository {
  static async create(data) {
    return prisma.trainStation.create({
      data: {
        station_id: generateId.station(),
        ...data
      }
    });
  }

  static async list(filters = {}) {
    const { name, cityId } = filters;
    return prisma.trainStation.findMany({
      where: {
        ...(name ? { name: { contains: name, mode: 'insensitive' } } : {}),
        ...(cityId ? { city_id: cityId } : {}),
      },
      include: { city: true },
      orderBy: { created_at: 'desc' },
    });
  }

  static async findById(id) {
    return prisma.trainStation.findUnique({
      where: { station_id: id },
      include: { city: true }
    });
  }

  static async update(id, data) {
    return prisma.trainStation.update({ where: { station_id: id }, data });
  }

  static async delete(id) {
    return prisma.trainStation.delete({ where: { station_id: id } });
  }

  // Get destinations near a station using lat/long calculations
  static async getDestinationsNearStation(station_id, limit = 10) {
    const station = await prisma.trainStation.findUnique({
      where: { station_id },
      include: { city: true }
    });

    if (!station) return [];

    // Get destinations in the same city or nearby
    return prisma.destination.findMany({
      where: {
        city_id: station.city_id
      },
      include: { city: true, opening_hours: true },
      take: limit,
      orderBy: { rating: 'desc' }
    });
  }
}
