import { prisma } from '@/helpers/db/prisma.js';

export default class StationRepository {
  static async create(data) {
    return prisma.trainStation.create({ data });
  }

  static async list(filters = {}) {
    const { name } = filters;
    return prisma.trainStation.findMany({
      where: name ? { name: { contains: name, mode: 'insensitive' } } : {},
      orderBy: { created_at: 'desc' },
    });
  }

  static async findById(id) {
    return prisma.trainStation.findUnique({ where: { station_id: id } });
  }

  static async update(id, data) {
    return prisma.trainStation.update({ where: { station_id: id }, data });
  }

  static async delete(id) {
    return prisma.trainStation.delete({ where: { station_id: id } });
  }

  static async createDistance(data) {
    return prisma.distanceFromStation.create({ data });
  }

  static async listDistances(station_id) {
    return prisma.distanceFromStation.findMany({ where: { station_id } });
  }

  static async findDistance(station_id, distance_id) {
    return prisma.distanceFromStation.findUnique({ where: { distance_id } });
  }

  static async deleteDistance(distance_id) {
    return prisma.distanceFromStation.delete({ where: { distance_id } });
  }

  static async destinationsByStation(station_id) {
    return prisma.destination.findMany({
      where: { distance_from_station: { station_id } },
      include: { distance_from_station: true, city: true },
      orderBy: { created_at: 'desc' }
    });
  }
}
