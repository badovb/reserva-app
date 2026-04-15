const paymentService = require("../services/paymentService");

async function simulatePayment(req, res) {
  try {
    const result = await paymentService.simulatePayment(req.body);
    return res.status(200).json(result);
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
}

module.exports = {
  simulatePayment,
};
