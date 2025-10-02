import { prisma } from '@/helpers/db/prisma.js';

export default class DestinationRepository {
  static async create(data) {
    return prisma.destination.create({ data, include: { opening_hours: true, city: true, distance_from_station: true } });
  }

  static async list(filters = {}) {
    const { cityId, category } = filters;
    return prisma.destination.findMany({
      where: {
        ...(cityId ? { city_id: cityId } : {}),
        ...(category ? { category } : {}),
      },
      include: { opening_hours: true, city: true, distance_from_station: true },
      orderBy: { created_at: 'desc' },
    });
  }

  static async findById(id) {
    return prisma.destination.findUnique({
      where: { destination_id: id },
      include: { opening_hours: true, city: true, distance_from_station: true },
    });
  }

  static async update(id, data) {
    return prisma.destination.update({
      where: { destination_id: id },
      data,
      include: { opening_hours: true, city: true, distance_from_station: true },
    });
  }

  static async upsertOpeningHour(destination_id, data) {
    const existing = await prisma.openingHour.findUnique({ where: { destination_id } });
    if (existing) {
      return prisma.openingHour.update({ where: { destination_id }, data });
    }
    return prisma.openingHour.create({ data: { destination_id, ...data } });
  }

  static async delete(id) {
    return prisma.destination.delete({ where: { destination_id: id } });
  }
}
