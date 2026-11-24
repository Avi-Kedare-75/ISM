const mongoose = require('mongoose');
async function connectDb() {

    try{
        await mongoose.connect('mongodb://localhost:27017/ism');
        console.log("MongoDb connected");
    }
    catch(e)
    {
        console.log("Error occuring connecting : ",e);
        process.exit();
    }
}

module.exports=connectDb;