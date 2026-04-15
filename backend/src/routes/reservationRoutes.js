const express = require("express");

const reservationController = require("../controllers/reservationController");
const authMiddleware = require("../middlewares/authMiddleware");

const router = express.Router();

router.use(authMiddleware);

router.get("/", reservationController.getReservations);
router.get("/availability", reservationController.getReservationAvailability);
router.post("/", reservationController.createReservation);
router.patch("/:id/cancel", reservationController.cancelReservation);

module.exports = router;
