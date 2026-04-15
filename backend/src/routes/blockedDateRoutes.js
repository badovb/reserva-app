const express = require("express");
const blockedDateController = require("../controllers/blockedDateController");
const authMiddleware = require("../middlewares/authMiddleware");
const adminMiddleware = require("../middlewares/adminMiddleware");

const router = express.Router();

router.get("/", authMiddleware, blockedDateController.getBlockedDates);
router.post("/", authMiddleware, adminMiddleware, blockedDateController.createBlockedDate);
router.patch("/:id", authMiddleware, adminMiddleware, blockedDateController.updateBlockedDate);
router.delete("/:id", authMiddleware, adminMiddleware, blockedDateController.deleteBlockedDate);

module.exports = router;
