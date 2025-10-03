import { prisma } from '@/helpers/db/prisma.js';
import { generateId } from '@/helpers/utils/id-generator.js';

export default class CityRepository {
  static async create(data) {
    return prisma.city.create({
      data: {
        city_id: generateId.city(),
        ...data
      }
    });
  }

  static async findById(cityId) {
    return prisma.city.findUnique({ where: { city_id: cityId } });
  }

  static async findByName(name) {
    return prisma.city.findUnique({ where: { name } });
  }

  static async list() {
    return prisma.city.findMany({ orderBy: { created_at: 'desc' } });
  }

  static async update(cityId, data) {
    return prisma.city.update({ where: { city_id: cityId }, data });
  }

  static async remove(cityId) {
    return prisma.city.delete({ where: { city_id: cityId } });
  }
}
