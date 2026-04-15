const blockedDateService = require("../services/blockedDateService");

async function getBlockedDates(_req, res) {
  try {
    const data = await blockedDateService.listBlockedDates();
    return res.status(200).json(data);
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
}

async function createBlockedDate(req, res) {
  try {
    const data = await blockedDateService.upsertBlockedDate(req.body);
    return res.status(201).json(data);
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
}

async function updateBlockedDate(req, res) {
  try {
    const data = await blockedDateService.upsertBlockedDate({
      ...req.body,
      id: req.params.id,
    });
    return res.status(200).json(data);
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
}

async function deleteBlockedDate(req, res) {
  try {
    await blockedDateService.deleteBlockedDate(req.params.id);
    return res.status(200).json({ message: "Data bloqueada removida com sucesso" });
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
}

module.exports = {
  getBlockedDates,
  createBlockedDate,
  updateBlockedDate,
  deleteBlockedDate,
};
