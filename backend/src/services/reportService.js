const prisma = require("../lib/prisma");

function toCsv(rows, headers) {
  const headerRow = headers.join(",");
  const body = rows
    .map((row) => headers.map((header) => `"${String(row[header] ?? "").replaceAll('"', '""')}"`).join(","))
    .join("\n");
  return `${headerRow}\n${body}`;
}

async function reservationsReport() {
  const rows = await prisma.reservation.findMany({
    include: { user: true, service: true },
    orderBy: { createdAt: "desc" },
  });
  const normalized = rows.map((row) => ({
    id: row.id,
    user: row.user.email,
    service: row.service.name,
    date: row.date.toISOString(),
    time: row.time,
    status: row.status,
    paymentStatus: row.paymentStatus,
  }));
  return {
    json: normalized,
    csv: toCsv(normalized, ["id", "user", "service", "date", "time", "status", "paymentStatus"]),
  };
}

async function usersReport() {
  const rows = await prisma.user.findMany({ orderBy: { createdAt: "desc" } });
  const normalized = rows.map((row) => ({
    id: row.id,
    name: row.name,
    email: row.email,
    role: row.role,
    createdAt: row.createdAt.toISOString(),
  }));
  return {
    json: normalized,
    csv: toCsv(normalized, ["id", "name", "email", "role", "createdAt"]),
  };
}

module.exports = {
  reservationsReport,
  usersReport,
};
