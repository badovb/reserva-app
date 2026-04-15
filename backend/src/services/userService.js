const prisma = require("../lib/prisma");

async function listUsers() {
  return prisma.user.findMany({
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
      createdAt: true,
    },
    orderBy: { createdAt: "desc" },
  });
}

async function updateUserRole({ id, role }) {
  if (!["USER", "ADMIN"].includes(role)) {
    throw new Error("Role invalida");
  }
  return prisma.user.update({
    where: { id: Number(id) },
    data: { role },
    select: { id: true, name: true, email: true, role: true },
  });
}

module.exports = {
  listUsers,
  updateUserRole,
};
