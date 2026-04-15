const prisma = require("../lib/prisma");

async function listBusinessHours() {
  return prisma.businessHour.findMany({
    include: { service: true },
    orderBy: [{ weekDay: "asc" }, { startTime: "asc" }],
  });
}

async function upsertBusinessHour(data) {
  const { id, serviceId, weekDay, startTime, endTime, active = true } = data;
  if (!serviceId || weekDay === undefined || !startTime || !endTime) {
    throw new Error("Campos obrigatorios: serviceId, weekDay, startTime, endTime");
  }
  if (startTime >= endTime) {
    throw new Error("O horario final deve ser maior que o inicial");
  }
  if (id) {
    return prisma.businessHour.update({
      where: { id: Number(id) },
      data: { serviceId: Number(serviceId), weekDay: Number(weekDay), startTime, endTime, active },
    });
  }
  return prisma.businessHour.create({
    data: { serviceId: Number(serviceId), weekDay: Number(weekDay), startTime, endTime, active },
  });
}

async function deleteBusinessHour(id) {
  return prisma.businessHour.delete({
    where: { id: Number(id) },
  });
}

module.exports = {
  listBusinessHours,
  upsertBusinessHour,
  deleteBusinessHour,
};
