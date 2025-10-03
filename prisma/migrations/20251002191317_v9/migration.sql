/*
  Warnings:

  - You are about to drop the column `distance_id` on the `destinations` table. All the data in the column will be lost.
  - You are about to drop the column `day_number` on the `trip_destinations` table. All the data in the column will be lost.
  - You are about to drop the column `notes` on the `trip_destinations` table. All the data in the column will be lost.
  - You are about to drop the column `visit_time` on the `trip_destinations` table. All the data in the column will be lost.
  - You are about to drop the `distance_from_station` table. If the table is not empty, all the data it contains will be lost.
  - Made the column `start_date` on table `trips` required. This step will fail if there are existing NULL values in that column.

*/
-- DropForeignKey
ALTER TABLE "public"."destinations" DROP CONSTRAINT "destinations_distance_id_fkey";

-- DropForeignKey
ALTER TABLE "public"."distance_from_station" DROP CONSTRAINT "distance_from_station_station_id_fkey";

-- DropIndex
DROP INDEX "public"."destinations_distance_id_idx";

-- AlterTable
ALTER TABLE "destinations" DROP COLUMN "distance_id";

-- AlterTable
ALTER TABLE "trip_destinations" DROP COLUMN "day_number",
DROP COLUMN "notes",
DROP COLUMN "visit_time";

-- AlterTable
ALTER TABLE "trips" ALTER COLUMN "start_date" SET NOT NULL;

-- DropTable
DROP TABLE "public"."distance_from_station";

-- DropEnum
DROP TYPE "public"."DayOfWeek";
