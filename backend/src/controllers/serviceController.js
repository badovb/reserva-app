const serviceCatalogService = require("../services/serviceCatalogService");

async function getServices(_req, res) {
  try {
    const data = await serviceCatalogService.listServices();
    return res.status(200).json(data);
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
}

async function createService(req, res) {
  try {
    const data = await serviceCatalogService.createService(req.body);
    return res.status(201).json(data);
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
}

async function updateService(req, res) {
  try {
    const data = await serviceCatalogService.updateService(req.params.id, req.body);
    return res.status(200).json(data);
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
}

module.exports = {
  getServices,
  createService,
  updateService,
};
