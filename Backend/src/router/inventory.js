const router = require('express').Router();
const Inventory = require('../controller/inventoryController');
const authMiddleware = require('../middleware/authMiddleware');
const authorizationMiddleware = require('../middleware/authorizationMiddleware');

router.post("/add",authMiddleware,authorizationMiddleware,Inventory.addInventory);
router.patch("/update",authMiddleware,authorizationMiddleware,Inventory.updateInventory);
router.delete("/delete",authMiddleware,authorizationMiddleware,Inventory.removeInventory);
router.get("/",authMiddleware,Inventory.getInventory);

module.exports=router;
