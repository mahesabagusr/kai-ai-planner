-- AlterTable
-- Drop the name column from trips table
-- Note: This change was already applied to the database, so it will be skipped if column doesn't exist
ALTER TABLE "trips" DROP COLUMN IF EXISTS "name";
