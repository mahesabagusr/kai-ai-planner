-- AlterTable
ALTER TABLE "trips" ADD COLUMN     "budget" DOUBLE PRECISION,
ADD COLUMN     "check_in" TIMESTAMP(3),
ADD COLUMN     "check_out" TIMESTAMP(3),
ADD COLUMN     "people_count" INTEGER DEFAULT 1,
ADD COLUMN     "recommendations" JSONB,
ADD COLUMN     "selected_hotels" JSONB,
ADD COLUMN     "total_cost" DOUBLE PRECISION;
