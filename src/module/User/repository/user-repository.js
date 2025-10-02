import { prisma } from "@/helpers/db/prisma.js";

export default class UserRepository {
  static async findUserByEmail(email) {
    return prisma.user.findFirst({
      where: {
        email: email,
      },
    });
  }

  static async createUser(userData) {
    const { firstName, lastName, email, hashPassword, signature, phone } = userData;

    return prisma.user.create({
      data: {
        email,
        first_name: firstName,
        last_name: lastName,
        password: hashPassword,
        signature,
        phone,
      },
      select: {
        user_id: true,
        email: true,
        first_name: true,
        last_name: true,
        phone: true,
        signature: true,
        created_at: true,
      }
    });
  }

  static async findUserById(userId) {
    return prisma.user.findUnique({
      where: { user_id: userId },
      select: {
        user_id: true,
        email: true,
        first_name: true,
        last_name: true,
        phone: true,
        signature: true,
        created_at: true,
        updated_at: true,
        _count: { select: { trips: true } },
        trips: {
          select: {
            trip_id: true,
            name: true,
            start_date: true,
            end_date: true,
            created_at: true,
          },
          orderBy: { created_at: 'desc' }
        }
      }
    });
  }

  static async findAllUsers() {
    return prisma.user.findMany({
      select: {
        user_id: true,
        email: true,
        first_name: true,
        last_name: true,
        phone: true,
        signature: true,
        created_at: true,
        updated_at: true,
        _count: { select: { trips: true } }
      },
      orderBy: { created_at: 'desc' }
    });
  }
}