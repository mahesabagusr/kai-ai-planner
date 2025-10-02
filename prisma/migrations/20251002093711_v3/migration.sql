/*
  Warnings:

  - You are about to drop the column `imageUrl` on the `cities` table. All the data in the column will be lost.
  - You are about to drop the column `latitude` on the `cities` table. All the data in the column will be lost.
  - You are about to drop the column `longitude` on the `cities` table. All the data in the column will be lost.
  - The primary key for the `destinations` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - You are about to drop the column `distanceFromStation` on the `destinations` table. All the data in the column will be lost.
  - You are about to drop the column `id` on the `destinations` table. All the data in the column will be lost.
  - The primary key for the `opening_hours` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - You are about to drop the column `destinationId` on the `opening_hours` table. All the data in the column will be lost.
  - You are about to drop the column `id` on the `opening_hours` table. All the data in the column will be lost.
  - The primary key for the `trip_destinations` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - You are about to drop the column `destinationId` on the `trip_destinations` table. All the data in the column will be lost.
  - You are about to drop the column `notes` on the `trip_destinations` table. All the data in the column will be lost.
  - You are about to drop the column `tripId` on the `trip_destinations` table. All the data in the column will be lost.
  - The primary key for the `trips` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - You are about to drop the column `id` on the `trips` table. All the data in the column will be lost.
  - The required column `destination_id` was added to the `destinations` table with a prisma-level default value. This is not possible if the table is not empty. Please add this column as optional, then populate it before making it required.
  - Added the required column `distance_id` to the `destinations` table without a default value. This is not possible if the table is not empty.
  - Added the required column `destination_id` to the `opening_hours` table without a default value. This is not possible if the table is not empty.
  - The required column `opening_hour_id` was added to the `opening_hours` table with a prisma-level default value. This is not possible if the table is not empty. Please add this column as optional, then populate it before making it required.
  - Added the required column `destination_id` to the `trip_destinations` table without a default value. This is not possible if the table is not empty.
  - Added the required column `trip_id` to the `trip_destinations` table without a default value. This is not possible if the table is not empty.
  - The required column `trip_id` was added to the `trips` table with a prisma-level default value. This is not possible if the table is not empty. Please add this column as optional, then populate it before making it required.

*/
-- DropForeignKey
ALTER TABLE "public"."opening_hours" DROP CONSTRAINT "opening_hours_destinationId_fkey";

-- DropForeignKey
ALTER TABLE "public"."trip_destinations" DROP CONSTRAINT "trip_destinations_destinationId_fkey";

-- DropForeignKey
ALTER TABLE "public"."trip_destinations" DROP CONSTRAINT "trip_destinations_tripId_fkey";

-- AlterTable
ALTER TABLE "cities" DROP COLUMN "imageUrl",
DROP COLUMN "latitude",
DROP COLUMN "longitude";

-- AlterTable
ALTER TABLE "destinations" DROP CONSTRAINT "destinations_pkey",
DROP COLUMN "distanceFromStation",
DROP COLUMN "id",
ADD COLUMN     "destination_id" TEXT NOT NULL,
ADD COLUMN     "distance_id" TEXT NOT NULL,
ADD CONSTRAINT "destinations_pkey" PRIMARY KEY ("destination_id");

-- AlterTable
ALTER TABLE "opening_hours" DROP CONSTRAINT "opening_hours_pkey",
DROP COLUMN "destinationId",
DROP COLUMN "id",
ADD COLUMN     "destination_id" TEXT NOT NULL,
ADD COLUMN     "opening_hour_id" TEXT NOT NULL,
ADD CONSTRAINT "opening_hours_pkey" PRIMARY KEY ("opening_hour_id");

-- AlterTable
ALTER TABLE "trip_destinations" DROP CONSTRAINT "trip_destinations_pkey",
DROP COLUMN "destinationId",
DROP COLUMN "notes",
DROP COLUMN "tripId",
ADD COLUMN     "destination_id" TEXT NOT NULL,
ADD COLUMN     "trip_id" TEXT NOT NULL,
ADD CONSTRAINT "trip_destinations_pkey" PRIMARY KEY ("trip_id", "destination_id");

-- AlterTable
ALTER TABLE "trips" DROP CONSTRAINT "trips_pkey",
DROP COLUMN "id",
ADD COLUMN     "trip_id" TEXT NOT NULL,
ADD CONSTRAINT "trips_pkey" PRIMARY KEY ("trip_id");

-- CreateTable
CREATE TABLE "train_stations" (
    "station_id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "latitude" DOUBLE PRECISION NOT NULL,
    "longitude" DOUBLE PRECISION NOT NULL,

    CONSTRAINT "train_stations_pkey" PRIMARY KEY ("station_id")
);

-- CreateTable
CREATE TABLE "distance_from_station" (
    "distance_id" TEXT NOT NULL,
    "distance" DOUBLE PRECISION NOT NULL,
    "station_id" TEXT NOT NULL,

    CONSTRAINT "distance_from_station_pkey" PRIMARY KEY ("distance_id")
);

-- AddForeignKey
ALTER TABLE "destinations" ADD CONSTRAINT "destinations_distance_id_fkey" FOREIGN KEY ("distance_id") REFERENCES "distance_from_station"("distance_id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "distance_from_station" ADD CONSTRAINT "distance_from_station_station_id_fkey" FOREIGN KEY ("station_id") REFERENCES "train_stations"("station_id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "opening_hours" ADD CONSTRAINT "opening_hours_destination_id_fkey" FOREIGN KEY ("destination_id") REFERENCES "destinations"("destination_id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "trip_destinations" ADD CONSTRAINT "trip_destinations_trip_id_fkey" FOREIGN KEY ("trip_id") REFERENCES "trips"("trip_id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "trip_destinations" ADD CONSTRAINT "trip_destinations_destination_id_fkey" FOREIGN KEY ("destination_id") REFERENCES "destinations"("destination_id") ON DELETE CASCADE ON UPDATE CASCADE;
