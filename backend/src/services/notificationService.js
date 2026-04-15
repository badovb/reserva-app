const prisma = require("../lib/prisma");

async function createNotification({ userId, type, message }) {
  return prisma.notification.create({
    data: {
      userId,
      type,
      message,
    },
  });
}

async function listNotifications(userId) {
  return prisma.notification.findMany({
    where: { userId },
    orderBy: { createdAt: "desc" },
  });
}

module.exports = {
  createNotification,
  listNotifications,
};
