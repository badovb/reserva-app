const prisma = require("../lib/prisma");

function normalizeDate(date) {
  const [year, month, day] = String(date).split("-");
  return new Date(Number(year), Number(month) - 1, Number(day));
}

function getDayRange(date) {
  const start = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  const end = new Date(date.getFullYear(), date.getMonth(), date.getDate() + 1);
  return { start, end };
}

function timeToMinutes(time) {
  const [hours, minutes] = String(time).split(":").map(Number);
  return hours * 60 + minutes;
}

function minutesToTime(totalMinutes) {
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}`;
}

function formatDateLabel(date) {
  const day = String(date.getDate()).padStart(2, "0");
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const year = date.getFullYear();
  return `${day}/${month}/${year}`;
}

function buildTimeSlots(startTime, endTime, durationMin) {
  const startMinutes = timeToMinutes(startTime);
  const endMinutes = timeToMinutes(endTime);
  const step = Number(durationMin);

  if (!step || startMinutes >= endMinutes) {
    return [];
  }

  const slots = [];

  for (let current = startMinutes; current + step <= endMinutes; current += step) {
    slots.push(minutesToTime(current));
  }

  return slots;
}

function formatReservationLabel({ date, time }) {
  return `${formatDateLabel(date)} as ${time}`;
}

async function getServiceForReservation(serviceId) {
  const service = await prisma.service.findUnique({
    where: { id: Number(serviceId) },
    select: {
      id: true,
      name: true,
      durationMin: true,
      active: true,
    },
  });

  if (!service) {
    throw new Error("Servico nao encontrado");
  }

  if (!service.active) {
    throw new Error("Este servico esta indisponivel para novas reservas");
  }

  return service;
}

async function getReservationAvailability({ serviceId, date, excludeReservationId }) {
  if (!serviceId || !date) {
    throw new Error("Servico e data sao obrigatorios");
  }

  const normalizedDate = normalizeDate(date);
  const { start, end } = getDayRange(normalizedDate);
  const numericServiceId = Number(serviceId);
  const service = await getServiceForReservation(numericServiceId);

  const blockedDates = await prisma.blockedDate.findMany({
    where: {
      date: {
        gte: start,
        lt: end,
      },
      OR: [{ serviceId: null }, { serviceId: numericServiceId }],
    },
  });
  const blockedDate =
    blockedDates.find((item) => item.serviceId === numericServiceId) ??
    blockedDates.find((item) => item.serviceId === null);

  if (blockedDate) {
    const suffix = blockedDate.reason ? `: ${blockedDate.reason}` : "";
    return {
      availableTimes: [],
      isBlocked: true,
      message: `Data indisponivel${suffix}`,
    };
  }

  const businessHours = await prisma.businessHour.findMany({
    where: {
      serviceId: numericServiceId,
      weekDay: normalizedDate.getDay(),
      active: true,
    },
    orderBy: [{ startTime: "asc" }, { endTime: "asc" }],
  });

  if (businessHours.length === 0) {
    return {
      availableTimes: [],
      isBlocked: false,
      message: "Nao ha horarios configurados para este dia",
    };
  }

  const reservationWhere = {
    serviceId: numericServiceId,
    date: {
      gte: start,
      lt: end,
    },
    status: {
      not: "CANCELLED",
    },
  };

  if (excludeReservationId) {
    reservationWhere.id = { not: Number(excludeReservationId) };
  }

  const reservations = await prisma.reservation.findMany({
    where: reservationWhere,
    select: {
      time: true,
    },
  });

  const reservedTimes = new Set(reservations.map((reservation) => reservation.time));
  const generatedTimes = businessHours.flatMap((businessHour) =>
    buildTimeSlots(businessHour.startTime, businessHour.endTime, service.durationMin),
  );

  const availableTimes = [...new Set(generatedTimes)]
    .filter((time) => !reservedTimes.has(time))
    .sort((left, right) => timeToMinutes(left) - timeToMinutes(right));

  if (availableTimes.length === 0) {
    return {
      availableTimes,
      isBlocked: false,
      message: "Todos os horarios deste dia ja foram preenchidos",
    };
  }

  return {
    availableTimes,
    isBlocked: false,
    message: "",
  };
}

async function listReservations({ userId, isAdmin = false }) {
  return prisma.reservation.findMany({
    where: isAdmin
      ? { status: { not: "CANCELLED" } }
      : { userId, status: { not: "CANCELLED" } },
    include: {
      user: {
        select: {
          id: true,
          name: true,
          email: true,
        },
      },
      service: true,
    },
    orderBy: [{ date: "asc" }, { time: "asc" }],
  });
}

async function createReservation({ userId, serviceId, date, time }) {
  if (!date || !time || !serviceId) {
    throw new Error("Servico, data e horario sao obrigatorios");
  }

  const normalizedDate = normalizeDate(date);
  const availability = await getReservationAvailability({ serviceId, date });

  if (!availability.availableTimes.includes(time)) {
    throw new Error(availability.message || "Escolha um horario disponivel para este servico");
  }

  return prisma.$transaction(async (tx) => {
    const createdReservation = await tx.reservation.create({
      data: {
        userId,
        serviceId: Number(serviceId),
        date: normalizedDate,
        time,
      },
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
        service: true,
      },
    });

    await tx.notification.create({
      data: {
        userId,
        type: "RESERVATION_CONFIRMED",
        message: `Reserva confirmada para ${formatReservationLabel(createdReservation)}`,
      },
    });

    return createdReservation;
  });
}

async function setReservationCancelled({
  reservation,
  reservationId,
  extraData = {},
  include = { service: true },
  client = prisma,
}) {
  const currentReservation =
    reservation ??
    (await client.reservation.findUnique({
      where: { id: Number(reservationId) },
    }));

  if (!currentReservation) {
    throw new Error("Reserva nao encontrada");
  }

  const duplicateCancelledReservation = await client.reservation.findFirst({
    where: {
      id: { not: currentReservation.id },
      date: currentReservation.date,
      time: currentReservation.time,
      serviceId: currentReservation.serviceId,
      status: "CANCELLED",
    },
  });

  if (duplicateCancelledReservation) {
    const deletedReservation = await client.reservation.delete({
      where: { id: currentReservation.id },
      include,
    });

    return {
      ...deletedReservation,
      ...extraData,
      status: "CANCELLED",
    };
  }

  return client.reservation.update({
    where: { id: currentReservation.id },
    data: {
      ...extraData,
      status: "CANCELLED",
    },
    include,
  });
}

async function cancelReservation({ reservationId, userId, isAdmin = false }) {
  const reservation = await prisma.reservation.findUnique({
    where: { id: Number(reservationId) },
  });

  if (!reservation) {
    throw new Error("Reserva nao encontrada");
  }

  if (!isAdmin && reservation.userId !== userId) {
    throw new Error("Voce nao pode cancelar esta reserva");
  }

  return prisma.$transaction(async (tx) => {
    const cancelledReservation = await setReservationCancelled({
      reservation,
      include: { service: true },
      client: tx,
    });

    await tx.notification.create({
      data: {
        userId: reservation.userId,
        type: "RESERVATION_CANCELLED",
        message: `Reserva cancelada para ${formatReservationLabel(reservation)}`,
      },
    });

    return cancelledReservation;
  });
}

module.exports = {
  listReservations,
  createReservation,
  cancelReservation,
  getReservationAvailability,
  setReservationCancelled,
};
