const prisma = require('../../config/prisma');

const findAll = () => prisma.service.findMany({ where: { isActive: true } });

const findById = (id) => prisma.service.findUnique({ where: { id } });

const create = (data) => prisma.service.create({ data });

const update = (id, data) => prisma.service.update({ where: { id }, data });

const remove = (id) => prisma.service.delete({ where: { id } });

module.exports = {
  findAll,
  findById,
  create,
  update,
  remove,
};
