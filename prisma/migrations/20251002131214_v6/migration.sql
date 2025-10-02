/*
  Warnings:

  - The values [TOURIST_ATTRACTION,CULTURAL,RELIGIOUS] on the enum `DestinationCategory` will be removed. If these variants are still used in the database, this will fail.
  - You are about to drop the column `price_range` on the `destinations` table. All the data in the column will be lost.
  - You are about to drop the column `tags` on the `destinations` table. All the data in the column will be lost.
  - You are about to drop the column `ticket_price` on the `destinations` table. All the data in the column will be lost.
  - You are about to drop the column `price_per_night` on the `hotels` table. All the data in the column will be lost.
  - You are about to drop the column `date_of_birth` on the `users` table. All the data in the column will be lost.
  - You are about to drop the column `gender` on the `users` table. All the data in the column will be lost.
  - You are about to drop the `train_tickets` table. If the table is not empty, all the data it contains will be lost.
  - Added the required column `transport_available` to the `destinations` table without a default value. This is not possible if the table is not empty.
  - Added the required column `price` to the `hotels` table without a default value. This is not possible if the table is not empty.

*/
-- AlterEnum
BEGIN;
CREATE TYPE "DestinationCategory_new" AS ENUM ('LANDMARK', 'RESTAURANT', 'SHOPPING', 'ENTERTAINMENT', 'NATURE', 'HISTORICAL');
ALTER TABLE "destinations" ALTER COLUMN "category" TYPE "DestinationCategory_new" USING ("category"::text::"DestinationCategory_new");
ALTER TYPE "DestinationCategory" RENAME TO "DestinationCategory_old";
ALTER TYPE "DestinationCategory_new" RENAME TO "DestinationCategory";
DROP TYPE "public"."DestinationCategory_old";
COMMIT;

-- DropForeignKey
ALTER TABLE "public"."train_tickets" DROP CONSTRAINT "train_tickets_arrival_station_id_fkey";

-- DropForeignKey
ALTER TABLE "public"."train_tickets" DROP CONSTRAINT "train_tickets_departure_station_id_fkey";

-- DropForeignKey
ALTER TABLE "public"."train_tickets" DROP CONSTRAINT "train_tickets_trip_id_fkey";

-- DropForeignKey
ALTER TABLE "public"."train_tickets" DROP CONSTRAINT "train_tickets_user_id_fkey";

-- AlterTable
ALTER TABLE "destinations" DROP COLUMN "price_range",
DROP COLUMN "tags",
DROP COLUMN "ticket_price",
ADD COLUMN     "transport_available" BOOLEAN NOT NULL;

-- AlterTable
ALTER TABLE "hotels" DROP COLUMN "price_per_night",
ADD COLUMN     "price" INTEGER NOT NULL;

-- AlterTable
ALTER TABLE "users" DROP COLUMN "date_of_birth",
DROP COLUMN "gender";

-- DropTable
DROP TABLE "public"."train_tickets";

-- DropEnum
DROP TYPE "public"."Gender";

-- DropEnum
DROP TYPE "public"."PriceRange";
