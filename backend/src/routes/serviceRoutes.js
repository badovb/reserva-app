const express = require("express");
const serviceController = require("../controllers/serviceController");
const authMiddleware = require("../middlewares/authMiddleware");
const adminMiddleware = require("../middlewares/adminMiddleware");

const router = express.Router();

router.get("/", authMiddleware, serviceController.getServices);
router.post("/", authMiddleware, adminMiddleware, serviceController.createService);
router.patch("/:id", authMiddleware, adminMiddleware, serviceController.updateService);

module.exports = router;
