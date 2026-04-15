const express = require("express");
const reportController = require("../controllers/reportController");
const authMiddleware = require("../middlewares/authMiddleware");
const adminMiddleware = require("../middlewares/adminMiddleware");

const router = express.Router();

router.get("/reservations", authMiddleware, adminMiddleware, reportController.getReservationsReport);
router.get("/users", authMiddleware, adminMiddleware, reportController.getUsersReport);

module.exports = router;
