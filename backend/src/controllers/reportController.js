const reportService = require("../services/reportService");

async function getReservationsReport(req, res) {
  try {
    const format = req.query.format || "json";
    const report = await reportService.reservationsReport();
    if (format === "csv") {
      res.setHeader("Content-Type", "text/csv");
      return res.status(200).send(report.csv);
    }
    return res.status(200).json(report.json);
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
}

async function getUsersReport(req, res) {
  try {
    const format = req.query.format || "json";
    const report = await reportService.usersReport();
    if (format === "csv") {
      res.setHeader("Content-Type", "text/csv");
      return res.status(200).send(report.csv);
    }
    return res.status(200).json(report.json);
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
}

module.exports = {
  getReservationsReport,
  getUsersReport,
};
