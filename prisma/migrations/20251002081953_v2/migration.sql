/*
  Warnings:

  - The primary key for the `cities` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - You are about to drop the column `id` on the `cities` table. All the data in the column will be lost.
  - You are about to drop the column `isPopular` on the `cities` table. All the data in the column will be lost.
  - You are about to drop the column `timezone` on the `cities` table. All the data in the column will be lost.
  - You are about to drop the column `cityId` on the `destinations` table. All the data in the column will be lost.
  - You are about to drop the column `estimatedDuration` on the `destinations` table. All the data in the column will be lost.
  - You are about to drop the column `images` on the `destinations` table. All the data in the column will be lost.
  - You are about to drop the column `isPopular` on the `destinations` table. All the data in the column will be lost.
  - You are about to drop the column `userId` on the `trips` table. All the data in the column will be lost.
  - The primary key for the `users` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - You are about to drop the column `id` on the `users` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[signature]` on the table `users` will be added. If there are existing duplicate values, this will fail.
  - The required column `city_id` was added to the `cities` table with a prisma-level default value. This is not possible if the table is not empty. Please add this column as optional, then populate it before making it required.
  - Added the required column `city_id` to the `destinations` table without a default value. This is not possible if the table is not empty.
  - Added the required column `user_id` to the `trips` table without a default value. This is not possible if the table is not empty.
  - Added the required column `firstName` to the `users` table without a default value. This is not possible if the table is not empty.
  - Added the required column `lastName` to the `users` table without a default value. This is not possible if the table is not empty.
  - Added the required column `password` to the `users` table without a default value. This is not possible if the table is not empty.
  - The required column `user_id` was added to the `users` table with a prisma-level default value. This is not possible if the table is not empty. Please add this column as optional, then populate it before making it required.

*/
-- DropForeignKey
ALTER TABLE "public"."destinations" DROP CONSTRAINT "destinations_cityId_fkey";

-- DropForeignKey
ALTER TABLE "public"."trips" DROP CONSTRAINT "trips_userId_fkey";

-- AlterTable
ALTER TABLE "cities" DROP CONSTRAINT "cities_pkey",
DROP COLUMN "id",
DROP COLUMN "isPopular",
DROP COLUMN "timezone",
ADD COLUMN     "city_id" TEXT NOT NULL,
ADD CONSTRAINT "cities_pkey" PRIMARY KEY ("city_id");

-- AlterTable
ALTER TABLE "destinations" DROP COLUMN "cityId",
DROP COLUMN "estimatedDuration",
DROP COLUMN "images",
DROP COLUMN "isPopular",
ADD COLUMN     "city_id" TEXT NOT NULL,
ADD COLUMN     "imageUrl" TEXT,
ALTER COLUMN "rating" SET DEFAULT 0;

-- AlterTable
ALTER TABLE "trips" DROP COLUMN "userId",
ADD COLUMN     "user_id" TEXT NOT NULL;

-- AlterTable
ALTER TABLE "users" DROP CONSTRAINT "users_pkey",
DROP COLUMN "id",
ADD COLUMN     "firstName" TEXT NOT NULL,
ADD COLUMN     "lastName" TEXT NOT NULL,
ADD COLUMN     "password" TEXT NOT NULL,
ADD COLUMN     "signature" TEXT,
ADD COLUMN     "user_id" TEXT NOT NULL,
ADD CONSTRAINT "users_pkey" PRIMARY KEY ("user_id");

-- CreateIndex
CREATE UNIQUE INDEX "users_signature_key" ON "users"("signature");

-- AddForeignKey
ALTER TABLE "destinations" ADD CONSTRAINT "destinations_city_id_fkey" FOREIGN KEY ("city_id") REFERENCES "cities"("city_id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "trips" ADD CONSTRAINT "trips_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("user_id") ON DELETE CASCADE ON UPDATE CASCADE;
