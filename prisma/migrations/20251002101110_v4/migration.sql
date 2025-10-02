/*
  Warnings:

  - A unique constraint covering the columns `[station_id,distance]` on the table `distance_from_station` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[destination_id,day]` on the table `opening_hours` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[name]` on the table `train_stations` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `updatedAt` to the `distance_from_station` table without a default value. This is not possible if the table is not empty.
  - Added the required column `city` to the `train_stations` table without a default value. This is not possible if the table is not empty.
  - Added the required column `updatedAt` to the `train_stations` table without a default value. This is not possible if the table is not empty.

*/
-- CreateEnum
CREATE TYPE "HotelRating" AS ENUM ('ONE_STAR', 'TWO_STAR', 'THREE_STAR', 'FOUR_STAR', 'FIVE_STAR');

-- CreateEnum
CREATE TYPE "TrainClass" AS ENUM ('ECONOMY', 'BUSINESS', 'EXECUTIVE', 'FIRST_CLASS');

-- CreateEnum
CREATE TYPE "BookingStatus" AS ENUM ('PENDING', 'CONFIRMED', 'CANCELLED', 'COMPLETED');

-- DropForeignKey
ALTER TABLE "public"."destinations" DROP CONSTRAINT "destinations_distance_id_fkey";

-- DropForeignKey
ALTER TABLE "public"."distance_from_station" DROP CONSTRAINT "distance_from_station_station_id_fkey";

-- AlterTable
ALTER TABLE "distance_from_station" ADD COLUMN     "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
ADD COLUMN     "updatedAt" TIMESTAMP(3) NOT NULL;

-- AlterTable
ALTER TABLE "train_stations" ADD COLUMN     "city" TEXT NOT NULL,
ADD COLUMN     "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
ADD COLUMN     "updatedAt" TIMESTAMP(3) NOT NULL;

-- AlterTable
ALTER TABLE "trip_destinations" ADD COLUMN     "notes" TEXT,
ADD COLUMN     "visitTime" TIMESTAMP(3);

-- CreateTable
CREATE TABLE "hotels" (
    "hotel_id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "address" TEXT NOT NULL,
    "latitude" DOUBLE PRECISION NOT NULL,
    "longitude" DOUBLE PRECISION NOT NULL,
    "rating" "HotelRating" NOT NULL,
    "pricePerNight" DOUBLE PRECISION NOT NULL,
    "imageUrl" TEXT,
    "amenities" TEXT[],
    "phoneNumber" TEXT,
    "email" TEXT,
    "city_id" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "hotels_pkey" PRIMARY KEY ("hotel_id")
);

-- CreateTable
CREATE TABLE "train_tickets" (
    "ticket_id" TEXT NOT NULL,
    "trainNumber" TEXT NOT NULL,
    "trainName" TEXT NOT NULL,
    "departureStation_id" TEXT NOT NULL,
    "arrivalStation_id" TEXT NOT NULL,
    "departureTime" TIMESTAMP(3) NOT NULL,
    "arrivalTime" TIMESTAMP(3) NOT NULL,
    "trainClass" "TrainClass" NOT NULL,
    "price" DOUBLE PRECISION NOT NULL,
    "availableSeats" INTEGER NOT NULL,
    "user_id" TEXT,
    "trip_id" TEXT,
    "bookingStatus" "BookingStatus" NOT NULL DEFAULT 'PENDING',
    "bookingDate" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "train_tickets_pkey" PRIMARY KEY ("ticket_id")
);

-- CreateTable
CREATE TABLE "trip_hotels" (
    "trip_id" TEXT NOT NULL,
    "hotel_id" TEXT NOT NULL,
    "checkIn" TIMESTAMP(3) NOT NULL,
    "checkOut" TIMESTAMP(3) NOT NULL,
    "roomCount" INTEGER NOT NULL DEFAULT 1,
    "totalPrice" DOUBLE PRECISION NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "trip_hotels_pkey" PRIMARY KEY ("trip_id","hotel_id","checkIn")
);

-- CreateIndex
CREATE INDEX "hotels_city_id_idx" ON "hotels"("city_id");

-- CreateIndex
CREATE INDEX "hotels_rating_idx" ON "hotels"("rating");

-- CreateIndex
CREATE INDEX "train_tickets_user_id_idx" ON "train_tickets"("user_id");

-- CreateIndex
CREATE INDEX "train_tickets_trip_id_idx" ON "train_tickets"("trip_id");

-- CreateIndex
CREATE INDEX "train_tickets_bookingStatus_idx" ON "train_tickets"("bookingStatus");

-- CreateIndex
CREATE INDEX "train_tickets_departureStation_id_idx" ON "train_tickets"("departureStation_id");

-- CreateIndex
CREATE INDEX "train_tickets_arrivalStation_id_idx" ON "train_tickets"("arrivalStation_id");

-- CreateIndex
CREATE INDEX "train_tickets_departureTime_idx" ON "train_tickets"("departureTime");

-- CreateIndex
CREATE INDEX "trip_hotels_trip_id_idx" ON "trip_hotels"("trip_id");

-- CreateIndex
CREATE INDEX "trip_hotels_hotel_id_idx" ON "trip_hotels"("hotel_id");

-- CreateIndex
CREATE INDEX "destinations_city_id_idx" ON "destinations"("city_id");

-- CreateIndex
CREATE INDEX "destinations_distance_id_idx" ON "destinations"("distance_id");

-- CreateIndex
CREATE INDEX "destinations_category_idx" ON "destinations"("category");

-- CreateIndex
CREATE INDEX "distance_from_station_station_id_idx" ON "distance_from_station"("station_id");

-- CreateIndex
CREATE UNIQUE INDEX "distance_from_station_station_id_distance_key" ON "distance_from_station"("station_id", "distance");

-- CreateIndex
CREATE INDEX "opening_hours_destination_id_idx" ON "opening_hours"("destination_id");

-- CreateIndex
CREATE UNIQUE INDEX "opening_hours_destination_id_day_key" ON "opening_hours"("destination_id", "day");

-- CreateIndex
CREATE UNIQUE INDEX "train_stations_name_key" ON "train_stations"("name");

-- CreateIndex
CREATE INDEX "train_stations_name_idx" ON "train_stations"("name");

-- CreateIndex
CREATE INDEX "trip_destinations_trip_id_idx" ON "trip_destinations"("trip_id");

-- CreateIndex
CREATE INDEX "trip_destinations_destination_id_idx" ON "trip_destinations"("destination_id");

-- CreateIndex
CREATE INDEX "trips_user_id_idx" ON "trips"("user_id");

-- CreateIndex
CREATE INDEX "trips_startDate_idx" ON "trips"("startDate");

-- AddForeignKey
ALTER TABLE "destinations" ADD CONSTRAINT "destinations_distance_id_fkey" FOREIGN KEY ("distance_id") REFERENCES "distance_from_station"("distance_id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "hotels" ADD CONSTRAINT "hotels_city_id_fkey" FOREIGN KEY ("city_id") REFERENCES "cities"("city_id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "train_tickets" ADD CONSTRAINT "train_tickets_departureStation_id_fkey" FOREIGN KEY ("departureStation_id") REFERENCES "train_stations"("station_id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "train_tickets" ADD CONSTRAINT "train_tickets_arrivalStation_id_fkey" FOREIGN KEY ("arrivalStation_id") REFERENCES "train_stations"("station_id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "train_tickets" ADD CONSTRAINT "train_tickets_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("user_id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "train_tickets" ADD CONSTRAINT "train_tickets_trip_id_fkey" FOREIGN KEY ("trip_id") REFERENCES "trips"("trip_id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "distance_from_station" ADD CONSTRAINT "distance_from_station_station_id_fkey" FOREIGN KEY ("station_id") REFERENCES "train_stations"("station_id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "trip_hotels" ADD CONSTRAINT "trip_hotels_trip_id_fkey" FOREIGN KEY ("trip_id") REFERENCES "trips"("trip_id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "trip_hotels" ADD CONSTRAINT "trip_hotels_hotel_id_fkey" FOREIGN KEY ("hotel_id") REFERENCES "hotels"("hotel_id") ON DELETE CASCADE ON UPDATE CASCADE;
