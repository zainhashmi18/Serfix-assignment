const prisma = require('../../config/prisma');

const findByEmail = (email) => prisma.user.findUnique({ where: { email } });

const create = (userData) => prisma.user.create({ data: userData });

module.exports = {
    findByEmail,
    create,
};
