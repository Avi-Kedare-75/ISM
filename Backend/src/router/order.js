const orderController = require('../controller/orderController');
const router = require('express').Router();
const authMiddleware = require('../middleware/authMiddleware');


router.post("/create",authMiddleware,orderController.createOrder);
router.get("/get",authMiddleware,orderController.getOrder);

module.exports=router;