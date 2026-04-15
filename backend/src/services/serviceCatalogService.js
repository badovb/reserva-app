const prisma = require("../lib/prisma");

async function listServices() {
  return prisma.service.findMany({ orderBy: { name: "asc" } });
}

async function createService(data) {
  const { name, durationMin, price } = data;
  if (!name || !durationMin) {
    throw new Error("Nome e duracao sao obrigatorios");
  }
  return prisma.service.create({
    data: {
      name,
      durationMin: Number(durationMin),
      price: Number(price || 0),
    },
  });
}

async function updateService(id, data) {
  return prisma.service.update({
    where: { id: Number(id) },
    data,
  });
}

module.exports = {
  listServices,
  createService,
  updateService,
};
