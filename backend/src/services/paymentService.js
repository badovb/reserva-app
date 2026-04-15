const prisma = require("../lib/prisma");
const { setReservationCancelled } = require("./reservationService");

function formatDateLabel(date) {
  const day = String(date.getDate()).padStart(2, "0");
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const year = date.getFullYear();
  return `${day}/${month}/${year}`;
}

function formatReservationLabel(reservation) {
  return `${formatDateLabel(reservation.date)} as ${reservation.time}`;
}

async function simulatePayment({ reservationId }) {
  const reservation = await prisma.reservation.findUnique({
    where: { id: Number(reservationId) },
  });

  if (!reservation) {
    throw new Error("Reserva nao encontrada");
  }

  const statuses = ["APPROVED", "DECLINED", "PENDING"];
  const randomStatus = statuses[Math.floor(Math.random() * statuses.length)];

  if (randomStatus === "DECLINED") {
    return prisma.$transaction(async (tx) => {
      const cancelledReservation = await setReservationCancelled({
        reservation,
        extraData: { paymentStatus: randomStatus },
        include: undefined,
        client: tx,
      });

      await tx.notification.create({
        data: {
          userId: reservation.userId,
          type: "RESERVATION_CANCELLED",
          message: `Pagamento recusado e reserva cancelada para ${formatReservationLabel(reservation)}`,
        },
      });

      return {
        reservationId: cancelledReservation.id,
        paymentStatus: randomStatus,
        status: "CANCELLED",
      };
    });
  }

  const updatedReservation = await prisma.$transaction(async (tx) => {
    const updated = await tx.reservation.update({
      where: { id: Number(reservationId) },
      data: { paymentStatus: randomStatus },
    });

    const paymentMessage =
      randomStatus === "APPROVED"
        ? `Pagamento aprovado para a reserva de ${formatReservationLabel(updated)}`
        : `Pagamento pendente para a reserva de ${formatReservationLabel(updated)}`;

    await tx.notification.create({
      data: {
        userId: reservation.userId,
        type: "RESERVATION_CONFIRMED",
        message: paymentMessage,
      },
    });

    return updated;
  });

  return {
    reservationId: updatedReservation.id,
    paymentStatus: updatedReservation.paymentStatus,
    status: updatedReservation.status,
  };
}

module.exports = {
  simulatePayment,
};
