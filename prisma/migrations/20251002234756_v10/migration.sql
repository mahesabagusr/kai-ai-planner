/*
  Warnings:

  - You are about to drop the column `city` on the `train_stations` table. All the data in the column will be lost.
  - Added the required column `city_id` to the `train_stations` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "train_stations" DROP COLUMN "city",
ADD COLUMN     "city_id" TEXT NOT NULL;

-- AddForeignKey
ALTER TABLE "train_stations" ADD CONSTRAINT "train_stations_city_id_fkey" FOREIGN KEY ("city_id") REFERENCES "cities"("city_id") ON DELETE RESTRICT ON UPDATE CASCADE;
