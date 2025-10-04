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

  static async findById(stationId, city_id) {
    console.log(stationId, city_id);

    const where = {};
    if (stationId !== undefined) {
      where.station_id = stationId;
    }

    if (city_id) {
      where.city_id = city_id;
    }

    return prisma.trainStation.findFirst({
      where,
      include: { city: true }
    });
  }

  static async update(id, data) {
    return prisma.trainStation.update({ where: { station_id: id }, data });
  }

  static async delete(id) {
    return prisma.trainStation.delete({ where: { station_id: id } });
  }

  static async getDestinationsNearStation({ station_id, city_id }, limit = 10) {
    let targetCityId = city_id;

    if (station_id && !city_id) {
      const station = await prisma.trainStation.findUnique({
        where: { station_id },
        include: { city: true }
      });

      if (!station) return [];
      targetCityId = station.city_id;
    }

    if (!targetCityId) return [];

    return prisma.destination.findMany({
      where: {
        city_id: targetCityId
      },
      include: { city: true, opening_hours: true },
      take: limit,
      orderBy: { rating: 'desc' }
    });
  }
}
