const prisma = require("../lib/prisma");

function normalizeDate(date) {
  const [year, month, day] = String(date).split("-");
  return new Date(Number(year), Number(month) - 1, Number(day));
}

async function listBlockedDates() {
  return prisma.blockedDate.findMany({
    include: { service: true },
    orderBy: [{ date: "asc" }, { serviceId: "asc" }],
  });
}

async function upsertBlockedDate({ id, date, reason, serviceId }) {
  if (!date) {
    throw new Error("Data obrigatoria");
  }

  const normalizedDate = normalizeDate(date);
  const payload = {
    date: normalizedDate,
    reason,
    serviceId: serviceId ? Number(serviceId) : null,
  };

  if (id) {
    return prisma.blockedDate.update({
      where: { id: Number(id) },
      data: payload,
      include: { service: true },
    });
  }

  return prisma.blockedDate.create({
    data: payload,
    include: { service: true },
  });
}

async function deleteBlockedDate(id) {
  return prisma.blockedDate.delete({
    where: { id: Number(id) },
  });
}

module.exports = {
  listBlockedDates,
  upsertBlockedDate,
  deleteBlockedDate,
};
