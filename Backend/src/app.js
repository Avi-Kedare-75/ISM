const express = require('express');
const app = express();
const Inventory = require('./router/inventory');
app.use(express.json());

app.use("/api/inventory",Inventory);


module.exports=app;