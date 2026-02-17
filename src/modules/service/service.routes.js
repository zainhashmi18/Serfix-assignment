const express = require('express');
const router = express.Router();
const ServiceController = require('./service.controller');
const { createServiceSchema, updateServiceSchema } = require('./service.validation');
const { validate } = require('../../middlewares/validate.middleware');
const { authenticate, authorize } = require('../../middlewares/auth.middleware');

router.get('/', authenticate, ServiceController.getAll);
router.get('/:id', authenticate, ServiceController.getById);

router.post('/', authenticate, authorize('ADMIN'), validate(createServiceSchema), ServiceController.create);
router.put('/:id', authenticate, authorize('ADMIN'), validate(updateServiceSchema), ServiceController.update);
router.delete('/:id', authenticate, authorize('ADMIN'), ServiceController.remove);

module.exports = router;
