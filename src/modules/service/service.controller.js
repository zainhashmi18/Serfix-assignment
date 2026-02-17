const ServiceService = require('./service.service');

const getAll = async (req, res, next) => {
  try {
    const services = await ServiceService.getAllServices();
    res.json({ success: true, data: services });
  } catch (err) {
    next(err);
  }
};

const getById = async (req, res, next) => {
  try {
    const service = await ServiceService.getServiceById(req.params.id);
    res.json({ success: true, data: service });
  } catch (err) {
    next(err);
  }
};

const create = async (req, res, next) => {
  try {
    const service = await ServiceService.createService(req.body);
    res.status(201).json({ success: true, data: service });
  } catch (err) {
    next(err);
  }
};

const update = async (req, res, next) => {
  try {
    const service = await ServiceService.updateService(req.params.id, req.body);
    res.json({ success: true, data: service });
  } catch (err) {
    next(err);
  }
};

const remove = async (req, res, next) => {
  try {
    await ServiceService.deleteService(req.params.id);
    res.json({ success: true, message: 'Service deleted successfully' });
  } catch (err) {
    next(err);
  }
};

module.exports = {
  getAll,
  getById,
  create,
  update,
  remove,
};
