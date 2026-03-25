const express = require('express');
const router = express.Router();
const controller = require('../controllers/inventorycontroller');

router.post('/product', controller.createProduct);
router.get('/inventory', controller.getAll);
router.post('/inventory/add', controller.addStock);
router.post('/inventory/remove', controller.removeStock);
router.post('/inventory/reserve', controller.reservation);
router.post('/inventory/sold', controller.sold);
router.get('/inventory/:id', controller.getById);

module.exports = router;