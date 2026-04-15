const notificationService = require("../services/notificationService");

async function getNotifications(req, res) {
  try {
    const notifications = await notificationService.listNotifications(req.userId);
    return res.status(200).json(notifications);
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
}

module.exports = {
  getNotifications,
};
