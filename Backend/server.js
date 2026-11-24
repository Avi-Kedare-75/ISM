const connectDb = require('./src/db/db');
const app = require('./src/app');

app.listen(3000,()=>{
    console.log("server running on 300")
    connectDb();
})