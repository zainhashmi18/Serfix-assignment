const ServiceRepo = require('./service.repository');

const getAllServices = async () => {
  return ServiceRepo.findAll();
};

const getServiceById = async (id) => {
  const service = await ServiceRepo.findById(id);
  if (!service) {
    const error = new Error('Service not found');
    error.statusCode = 404;
    throw error;
  }
  return service;
};

const createService = async (data) => {
  return ServiceRepo.create(data);
};

const updateService = async (id, data) => {
  await getServiceById(id);  
  return ServiceRepo.update(id, data);
};

const deleteService = async (id) => {
  await getServiceById(id);  
  return ServiceRepo.remove(id);
};

module.exports = {
  getAllServices,
  getServiceById,
  createService,
  updateService,
  deleteService,
};
