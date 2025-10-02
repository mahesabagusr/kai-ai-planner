/*
  Warnings:

  - You are about to drop the column `day` on the `opening_hours` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[destination_id]` on the table `opening_hours` will be added. If there are existing duplicate values, this will fail.

*/
-- DropIndex
DROP INDEX "public"."opening_hours_destination_id_day_key";

-- AlterTable
ALTER TABLE "opening_hours" DROP COLUMN "day";

-- DropEnum
DROP TYPE "public"."BookingStatus";

-- DropEnum
DROP TYPE "public"."TrainClass";

-- CreateIndex
CREATE UNIQUE INDEX "opening_hours_destination_id_key" ON "opening_hours"("destination_id");
