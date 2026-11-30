const express = require('express');
const app = express();
const Inventory = require('./router/inventory');
const Order = require('./router/order');
app.use(express.json());

app.use("/api/inventory",Inventory);
app.use("/api/order",Order);


module.exports=app;