const express = require('express');
const controller = require('../controllers/studentController');
const router = express.Router();

router.post('/', controller.create);
router.get('/', controller.list);
router.get('/:id', controller.validId, controller.getById);
router.put('/:id', controller.validId, controller.update);
router.delete('/:id', controller.validId, controller.remove);

module.exports = router;