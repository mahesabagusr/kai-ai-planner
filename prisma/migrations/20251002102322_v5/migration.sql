/*
  Warnings:

  - You are about to drop the column `createdAt` on the `cities` table. All the data in the column will be lost.
  - You are about to drop the column `updatedAt` on the `cities` table. All the data in the column will be lost.
  - You are about to drop the column `createdAt` on the `destinations` table. All the data in the column will be lost.
  - You are about to drop the column `imageUrl` on the `destinations` table. All the data in the column will be lost.
  - You are about to drop the column `priceRange` on the `destinations` table. All the data in the column will be lost.
  - You are about to drop the column `ticketPrice` on the `destinations` table. All the data in the column will be lost.
  - You are about to drop the column `updatedAt` on the `destinations` table. All the data in the column will be lost.
  - You are about to drop the column `createdAt` on the `distance_from_station` table. All the data in the column will be lost.
  - You are about to drop the column `updatedAt` on the `distance_from_station` table. All the data in the column will be lost.
  - You are about to drop the column `createdAt` on the `hotels` table. All the data in the column will be lost.
  - You are about to drop the column `imageUrl` on the `hotels` table. All the data in the column will be lost.
  - You are about to drop the column `phoneNumber` on the `hotels` table. All the data in the column will be lost.
  - You are about to drop the column `pricePerNight` on the `hotels` table. All the data in the column will be lost.
  - You are about to drop the column `updatedAt` on the `hotels` table. All the data in the column will be lost.
  - You are about to drop the column `createdAt` on the `train_stations` table. All the data in the column will be lost.
  - You are about to drop the column `updatedAt` on the `train_stations` table. All the data in the column will be lost.
  - You are about to drop the column `arrivalStation_id` on the `train_tickets` table. All the data in the column will be lost.
  - You are about to drop the column `arrivalTime` on the `train_tickets` table. All the data in the column will be lost.
  - You are about to drop the column `availableSeats` on the `train_tickets` table. All the data in the column will be lost.
  - You are about to drop the column `bookingDate` on the `train_tickets` table. All the data in the column will be lost.
  - You are about to drop the column `bookingStatus` on the `train_tickets` table. All the data in the column will be lost.
  - You are about to drop the column `createdAt` on the `train_tickets` table. All the data in the column will be lost.
  - You are about to drop the column `departureStation_id` on the `train_tickets` table. All the data in the column will be lost.
  - You are about to drop the column `departureTime` on the `train_tickets` table. All the data in the column will be lost.
  - You are about to drop the column `trainClass` on the `train_tickets` table. All the data in the column will be lost.
  - You are about to drop the column `trainName` on the `train_tickets` table. All the data in the column will be lost.
  - You are about to drop the column `trainNumber` on the `train_tickets` table. All the data in the column will be lost.
  - You are about to drop the column `updatedAt` on the `train_tickets` table. All the data in the column will be lost.
  - You are about to drop the column `dayNumber` on the `trip_destinations` table. All the data in the column will be lost.
  - You are about to drop the column `visitTime` on the `trip_destinations` table. All the data in the column will be lost.
  - The primary key for the `trip_hotels` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - You are about to drop the column `checkIn` on the `trip_hotels` table. All the data in the column will be lost.
  - You are about to drop the column `checkOut` on the `trip_hotels` table. All the data in the column will be lost.
  - You are about to drop the column `createdAt` on the `trip_hotels` table. All the data in the column will be lost.
  - You are about to drop the column `roomCount` on the `trip_hotels` table. All the data in the column will be lost.
  - You are about to drop the column `totalPrice` on the `trip_hotels` table. All the data in the column will be lost.
  - You are about to drop the column `updatedAt` on the `trip_hotels` table. All the data in the column will be lost.
  - You are about to drop the column `createdAt` on the `trips` table. All the data in the column will be lost.
  - You are about to drop the column `endDate` on the `trips` table. All the data in the column will be lost.
  - You are about to drop the column `startDate` on the `trips` table. All the data in the column will be lost.
  - You are about to drop the column `updatedAt` on the `trips` table. All the data in the column will be lost.
  - You are about to drop the column `createdAt` on the `users` table. All the data in the column will be lost.
  - You are about to drop the column `dateOfBirth` on the `users` table. All the data in the column will be lost.
  - You are about to drop the column `firstName` on the `users` table. All the data in the column will be lost.
  - You are about to drop the column `lastName` on the `users` table. All the data in the column will be lost.
  - You are about to drop the column `updatedAt` on the `users` table. All the data in the column will be lost.
  - Added the required column `updated_at` to the `cities` table without a default value. This is not possible if the table is not empty.
  - Added the required column `price_range` to the `destinations` table without a default value. This is not possible if the table is not empty.
  - Added the required column `updated_at` to the `destinations` table without a default value. This is not possible if the table is not empty.
  - Added the required column `updated_at` to the `distance_from_station` table without a default value. This is not possible if the table is not empty.
  - Added the required column `price_per_night` to the `hotels` table without a default value. This is not possible if the table is not empty.
  - Added the required column `updated_at` to the `hotels` table without a default value. This is not possible if the table is not empty.
  - Added the required column `updated_at` to the `train_stations` table without a default value. This is not possible if the table is not empty.
  - Added the required column `arrival_station_id` to the `train_tickets` table without a default value. This is not possible if the table is not empty.
  - Added the required column `arrival_time` to the `train_tickets` table without a default value. This is not possible if the table is not empty.
  - Added the required column `available_seats` to the `train_tickets` table without a default value. This is not possible if the table is not empty.
  - Added the required column `departure_station_id` to the `train_tickets` table without a default value. This is not possible if the table is not empty.
  - Added the required column `departure_time` to the `train_tickets` table without a default value. This is not possible if the table is not empty.
  - Added the required column `train_class` to the `train_tickets` table without a default value. This is not possible if the table is not empty.
  - Added the required column `train_name` to the `train_tickets` table without a default value. This is not possible if the table is not empty.
  - Added the required column `train_number` to the `train_tickets` table without a default value. This is not possible if the table is not empty.
  - Added the required column `updated_at` to the `train_tickets` table without a default value. This is not possible if the table is not empty.
  - Added the required column `check_in` to the `trip_hotels` table without a default value. This is not possible if the table is not empty.
  - Added the required column `check_out` to the `trip_hotels` table without a default value. This is not possible if the table is not empty.
  - Added the required column `total_price` to the `trip_hotels` table without a default value. This is not possible if the table is not empty.
  - Added the required column `updated_at` to the `trip_hotels` table without a default value. This is not possible if the table is not empty.
  - Added the required column `updated_at` to the `trips` table without a default value. This is not possible if the table is not empty.
  - Added the required column `date_of_birth` to the `users` table without a default value. This is not possible if the table is not empty.
  - Added the required column `first_name` to the `users` table without a default value. This is not possible if the table is not empty.
  - Added the required column `last_name` to the `users` table without a default value. This is not possible if the table is not empty.
  - Added the required column `updated_at` to the `users` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "public"."train_tickets" DROP CONSTRAINT "train_tickets_arrivalStation_id_fkey";

-- DropForeignKey
ALTER TABLE "public"."train_tickets" DROP CONSTRAINT "train_tickets_departureStation_id_fkey";

-- DropIndex
DROP INDEX "public"."train_tickets_arrivalStation_id_idx";

-- DropIndex
DROP INDEX "public"."train_tickets_bookingStatus_idx";

-- DropIndex
DROP INDEX "public"."train_tickets_departureStation_id_idx";

-- DropIndex
DROP INDEX "public"."train_tickets_departureTime_idx";

-- DropIndex
DROP INDEX "public"."trips_startDate_idx";

-- AlterTable
ALTER TABLE "cities" DROP COLUMN "createdAt",
DROP COLUMN "updatedAt",
ADD COLUMN     "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
ADD COLUMN     "updated_at" TIMESTAMP(3) NOT NULL;

-- AlterTable
ALTER TABLE "destinations" DROP COLUMN "createdAt",
DROP COLUMN "imageUrl",
DROP COLUMN "priceRange",
DROP COLUMN "ticketPrice",
DROP COLUMN "updatedAt",
ADD COLUMN     "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
ADD COLUMN     "image_url" TEXT,
ADD COLUMN     "price_range" "PriceRange" NOT NULL,
ADD COLUMN     "ticket_price" DOUBLE PRECISION,
ADD COLUMN     "updated_at" TIMESTAMP(3) NOT NULL;

-- AlterTable
ALTER TABLE "distance_from_station" DROP COLUMN "createdAt",
DROP COLUMN "updatedAt",
ADD COLUMN     "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
ADD COLUMN     "updated_at" TIMESTAMP(3) NOT NULL;

-- AlterTable
ALTER TABLE "hotels" DROP COLUMN "createdAt",
DROP COLUMN "imageUrl",
DROP COLUMN "phoneNumber",
DROP COLUMN "pricePerNight",
DROP COLUMN "updatedAt",
ADD COLUMN     "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
ADD COLUMN     "image_url" TEXT,
ADD COLUMN     "phone_number" TEXT,
ADD COLUMN     "price_per_night" DOUBLE PRECISION NOT NULL,
ADD COLUMN     "updated_at" TIMESTAMP(3) NOT NULL;

-- AlterTable
ALTER TABLE "train_stations" DROP COLUMN "createdAt",
DROP COLUMN "updatedAt",
ADD COLUMN     "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
ADD COLUMN     "updated_at" TIMESTAMP(3) NOT NULL;

-- AlterTable
ALTER TABLE "train_tickets" DROP COLUMN "arrivalStation_id",
DROP COLUMN "arrivalTime",
DROP COLUMN "availableSeats",
DROP COLUMN "bookingDate",
DROP COLUMN "bookingStatus",
DROP COLUMN "createdAt",
DROP COLUMN "departureStation_id",
DROP COLUMN "departureTime",
DROP COLUMN "trainClass",
DROP COLUMN "trainName",
DROP COLUMN "trainNumber",
DROP COLUMN "updatedAt",
ADD COLUMN     "arrival_station_id" TEXT NOT NULL,
ADD COLUMN     "arrival_time" TIMESTAMP(3) NOT NULL,
ADD COLUMN     "available_seats" INTEGER NOT NULL,
ADD COLUMN     "booking_date" TIMESTAMP(3),
ADD COLUMN     "booking_status" "BookingStatus" NOT NULL DEFAULT 'PENDING',
ADD COLUMN     "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
ADD COLUMN     "departure_station_id" TEXT NOT NULL,
ADD COLUMN     "departure_time" TIMESTAMP(3) NOT NULL,
ADD COLUMN     "train_class" "TrainClass" NOT NULL,
ADD COLUMN     "train_name" TEXT NOT NULL,
ADD COLUMN     "train_number" TEXT NOT NULL,
ADD COLUMN     "updated_at" TIMESTAMP(3) NOT NULL;

-- AlterTable
ALTER TABLE "trip_destinations" DROP COLUMN "dayNumber",
DROP COLUMN "visitTime",
ADD COLUMN     "day_number" INTEGER,
ADD COLUMN     "visit_time" TIMESTAMP(3);

-- AlterTable
ALTER TABLE "trip_hotels" DROP CONSTRAINT "trip_hotels_pkey",
DROP COLUMN "checkIn",
DROP COLUMN "checkOut",
DROP COLUMN "createdAt",
DROP COLUMN "roomCount",
DROP COLUMN "totalPrice",
DROP COLUMN "updatedAt",
ADD COLUMN     "check_in" TIMESTAMP(3) NOT NULL,
ADD COLUMN     "check_out" TIMESTAMP(3) NOT NULL,
ADD COLUMN     "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
ADD COLUMN     "room_count" INTEGER NOT NULL DEFAULT 1,
ADD COLUMN     "total_price" DOUBLE PRECISION NOT NULL,
ADD COLUMN     "updated_at" TIMESTAMP(3) NOT NULL,
ADD CONSTRAINT "trip_hotels_pkey" PRIMARY KEY ("trip_id", "hotel_id", "check_in");

-- AlterTable
ALTER TABLE "trips" DROP COLUMN "createdAt",
DROP COLUMN "endDate",
DROP COLUMN "startDate",
DROP COLUMN "updatedAt",
ADD COLUMN     "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
ADD COLUMN     "end_date" TIMESTAMP(3),
ADD COLUMN     "start_date" TIMESTAMP(3),
ADD COLUMN     "updated_at" TIMESTAMP(3) NOT NULL;

-- AlterTable
ALTER TABLE "users" DROP COLUMN "createdAt",
DROP COLUMN "dateOfBirth",
DROP COLUMN "firstName",
DROP COLUMN "lastName",
DROP COLUMN "updatedAt",
ADD COLUMN     "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
ADD COLUMN     "date_of_birth" TIMESTAMP(3) NOT NULL,
ADD COLUMN     "first_name" TEXT NOT NULL,
ADD COLUMN     "last_name" TEXT NOT NULL,
ADD COLUMN     "updated_at" TIMESTAMP(3) NOT NULL;

-- CreateIndex
CREATE INDEX "train_tickets_booking_status_idx" ON "train_tickets"("booking_status");

-- CreateIndex
CREATE INDEX "train_tickets_departure_station_id_idx" ON "train_tickets"("departure_station_id");

-- CreateIndex
CREATE INDEX "train_tickets_arrival_station_id_idx" ON "train_tickets"("arrival_station_id");

-- CreateIndex
CREATE INDEX "train_tickets_departure_time_idx" ON "train_tickets"("departure_time");

-- CreateIndex
CREATE INDEX "trips_start_date_idx" ON "trips"("start_date");

-- AddForeignKey
ALTER TABLE "train_tickets" ADD CONSTRAINT "train_tickets_departure_station_id_fkey" FOREIGN KEY ("departure_station_id") REFERENCES "train_stations"("station_id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "train_tickets" ADD CONSTRAINT "train_tickets_arrival_station_id_fkey" FOREIGN KEY ("arrival_station_id") REFERENCES "train_stations"("station_id") ON DELETE RESTRICT ON UPDATE CASCADE;
