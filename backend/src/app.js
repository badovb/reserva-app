const express = require("express");
const cors = require("cors");

const authRoutes = require("./routes/authRoutes");
const reservationRoutes = require("./routes/reservationRoutes");
const serviceRoutes = require("./routes/serviceRoutes");
const scheduleRoutes = require("./routes/scheduleRoutes");
const blockedDateRoutes = require("./routes/blockedDateRoutes");
const userRoutes = require("./routes/userRoutes");
const reportRoutes = require("./routes/reportRoutes");
const paymentRoutes = require("./routes/paymentRoutes");
const notificationRoutes = require("./routes/notificationRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/health", (_req, res) => {
  res.status(200).json({ message: "API online" });
});

app.use("/auth", authRoutes);
app.use("/reservations", reservationRoutes);
app.use("/services", serviceRoutes);
app.use("/schedules", scheduleRoutes);
app.use("/blocked-dates", blockedDateRoutes);
app.use("/users", userRoutes);
app.use("/reports", reportRoutes);
app.use("/payments", paymentRoutes);
app.use("/notifications", notificationRoutes);

module.exports = app;
