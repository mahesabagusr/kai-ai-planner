/*
  Warnings:

  - You are about to drop the column `transport_available` on the `destinations` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "destinations" DROP COLUMN "transport_available";

-- CreateTable
CREATE TABLE "transport_available" (
    "transportation_avaiable_id" TEXT NOT NULL,
    "krl" BOOLEAN NOT NULL,
    "mrt" BOOLEAN NOT NULL,
    "lrt" BOOLEAN NOT NULL,
    "destination_id" TEXT NOT NULL,

    CONSTRAINT "transport_available_pkey" PRIMARY KEY ("transportation_avaiable_id")
);

-- AddForeignKey
ALTER TABLE "transport_available" ADD CONSTRAINT "transport_available_destination_id_fkey" FOREIGN KEY ("destination_id") REFERENCES "destinations"("destination_id") ON DELETE RESTRICT ON UPDATE CASCADE;
