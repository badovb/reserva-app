const scheduleService = require("../services/scheduleService");

async function getBusinessHours(_req, res) {
  try {
    const data = await scheduleService.listBusinessHours();
    return res.status(200).json(data);
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
}

async function saveBusinessHour(req, res) {
  try {
    const data = await scheduleService.upsertBusinessHour(req.body);
    return res.status(200).json(data);
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
}

async function deleteBusinessHour(req, res) {
  try {
    await scheduleService.deleteBusinessHour(req.params.id);
    return res.status(200).json({ message: "Horario removido com sucesso" });
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
}

module.exports = {
  getBusinessHours,
  saveBusinessHour,
  deleteBusinessHour,
};
