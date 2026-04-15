require("dotenv").config();

const express = require("express");
const cors = require("cors");

const authRoutes = require("./src/routes/authRoutes");
const reservationRoutes = require("./src/routes/reservationRoutes");
const serviceRoutes = require("./src/routes/serviceRoutes");
const scheduleRoutes = require("./src/routes/scheduleRoutes");
const blockedDateRoutes = require("./src/routes/blockedDateRoutes");
const userRoutes = require("./src/routes/userRoutes");
const reportRoutes = require("./src/routes/reportRoutes");
const paymentRoutes = require("./src/routes/paymentRoutes");
const notificationRoutes = require("./src/routes/notificationRoutes");

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

app.get("/", (_req, res) => {
  res.status(200).send("API rodando");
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

app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});
