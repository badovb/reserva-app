const express = require("express");
const paymentController = require("../controllers/paymentController");
const authMiddleware = require("../middlewares/authMiddleware");

const router = express.Router();

router.post("/simulate", authMiddleware, paymentController.simulatePayment);

module.exports = router;
