const express = require("express");
const scheduleController = require("../controllers/scheduleController");
const authMiddleware = require("../middlewares/authMiddleware");
const adminMiddleware = require("../middlewares/adminMiddleware");

const router = express.Router();

router.get("/", authMiddleware, scheduleController.getBusinessHours);
router.post("/", authMiddleware, adminMiddleware, scheduleController.saveBusinessHour);
router.delete("/:id", authMiddleware, adminMiddleware, scheduleController.deleteBusinessHour);

module.exports = router;
