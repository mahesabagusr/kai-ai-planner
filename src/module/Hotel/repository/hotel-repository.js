import { prisma } from '@/helpers/db/prisma.js';
import { generateId } from '@/helpers/utils/id-generator.js';

export default class HotelRepository {
  static async create(data) {
    return prisma.hotel.create({
      data: {
        hotel_id: generateId.hotel(),
        ...data
      }
    });
  }

  static async list(filters = {}) {
    const { cityId, rating } = filters;
    return prisma.hotel.findMany({
      where: {
        ...(cityId ? { city_id: cityId } : {}),
        ...(rating ? { rating } : {}),
      },
      include: {
        city: true,
      },
      orderBy: { created_at: 'desc' },
    });
  }

  static async findById(id) {
    return prisma.hotel.findUnique({ where: { hotel_id: id } });
  }

  static async update(id, data) {
    return prisma.hotel.update({ where: { hotel_id: id }, data });
  }

  static async delete(id) {
    return prisma.hotel.delete({ where: { hotel_id: id } });
  }
}
