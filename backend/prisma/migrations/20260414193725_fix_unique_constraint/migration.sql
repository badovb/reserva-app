/*
  Warnings:

  - A unique constraint covering the columns `[date,time,serviceId,status]` on the table `Reservation` will be added. If there are existing duplicate values, this will fail.

*/
-- DropIndex
DROP INDEX "Reservation_date_time_key";

-- CreateIndex
CREATE UNIQUE INDEX "Reservation_date_time_serviceId_status_key" ON "Reservation"("date", "time", "serviceId", "status");
