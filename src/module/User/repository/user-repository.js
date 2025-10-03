import { prisma } from "@/helpers/db/prisma.js";
import { generateId } from "@/helpers/utils/id-generator.js";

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
        user_id: generateId.user(),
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

  static async saveRefreshToken(token, userId) {
    return prisma.refreshToken.create({
      data: {
        token,
        user_id: userId,
        expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)
      }
    });
  }

  static async findActiveRefreshToken(token) {
    return prisma.refreshToken.findFirst({
      where: { token: token },
      include: { user: true }
    });
  }

  static async deleteRefreshTokenById(tokenId) {
    return prisma.refreshToken.delete({
      where: { id: tokenId }
    });
  }

  static async deleteRefreshTokenByToken(token) {
    return prisma.refreshToken.deleteMany({
      where: { token: token },
    });
  }
}