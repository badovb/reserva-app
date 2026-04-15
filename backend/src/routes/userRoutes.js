const express = require("express");
const userController = require("../controllers/userController");
const authMiddleware = require("../middlewares/authMiddleware");
const adminMiddleware = require("../middlewares/adminMiddleware");

const router = express.Router();

router.get("/me", authMiddleware, userController.getMe);
router.get("/", authMiddleware, adminMiddleware, userController.getUsers);
router.patch("/:id/role", authMiddleware, adminMiddleware, userController.patchUserRole);

module.exports = router;
