import { prisma } from '@/helpers/db/prisma.js';
import { generateId } from '@/helpers/utils/id-generator.js';

export default class DestinationRepository {
  static async create(data) {
    return prisma.destination.create({
      data: {
        destination_id: generateId.destination(),
        ...data
      },
      include: { opening_hours: true, city: true, transport_available: true }
    });
  }
  
  static async list(filters = {}) {
    const { cityId, category } = filters;
    return prisma.destination.findMany({
      where: {
        ...(cityId ? { city_id: cityId } : {}),
        ...(category ? { category } : {}),
      },
      include: { opening_hours: true, city: true, transport_available: true },
      orderBy: { created_at: 'desc' },
    });
  }

  static async findById(id) {
    return prisma.destination.findUnique({
      where: { destination_id: id },
      include: { opening_hours: true, city: true, transport_available: true },
    });
  }

  static async update(id, data) {
    return prisma.destination.update({
      where: { destination_id: id },
      data,
      include: { opening_hours: true, city: true, transport_available: true },
    });
  }

  static async upsertOpeningHour(destination_id, data) {
    const existing = await prisma.openingHour.findUnique({ where: { destination_id } });
    if (existing) {
      return prisma.openingHour.update({ where: { destination_id }, data });
    }
    return prisma.openingHour.create({
      data: {
        opening_hour_id: generateId.openingHour(),
        destination_id,
        ...data
      }
    });
  }

  static async upsertTransportAvailable(destination_id, data) {
    const existing = await prisma.transport_available.findFirst({ where: { destination_id } });
    if (existing) {
      return prisma.transport_available.update({
        where: { transportation_avaiable_id: existing.transportation_avaiable_id },
        data
      });
    }
    return prisma.transport_available.create({
      data: {
        transportation_avaiable_id: generateId.transport(),
        destination_id,
        ...data
      }
    });
  }

  static async delete(id) {
    return prisma.destination.delete({ where: { destination_id: id } });
  }
}
