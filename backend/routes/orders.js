const express = require('express');
const orderController = require('../controllers/orderController');
const auth = require('../middleware/auth');

const router = express.Router();

router.use(auth);

router.post('/', orderController.placeOrder);
router.get('/', orderController.getUserOrders);

module.exports = router;
