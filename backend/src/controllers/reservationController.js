const reservationService = require("../services/reservationService");

async function getReservations(req, res) {
  try {
    const data = await reservationService.listReservations({
      userId: req.userId,
      isAdmin: req.user?.role === "ADMIN",
    });

    return res.status(200).json(data);
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
}

async function getReservationAvailability(req, res) {
  try {
    const data = await reservationService.getReservationAvailability({
      serviceId: req.query.serviceId,
      date: req.query.date,
    });

    return res.status(200).json(data);
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
}

async function createReservation(req, res) {
  try {
    const data = await reservationService.createReservation({
      userId: req.userId,
      serviceId: req.body.serviceId,
      date: req.body.date,
      time: req.body.time,
    });

    return res.status(201).json(data);
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
}

async function cancelReservation(req, res) {
  try {
    const data = await reservationService.cancelReservation({
      reservationId: req.params.id,
      userId: req.userId,
      isAdmin: req.user?.role === "ADMIN",
    });

    return res.status(200).json(data);
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
}

module.exports = {
  getReservations,
  getReservationAvailability,
  createReservation,
  cancelReservation,
};
