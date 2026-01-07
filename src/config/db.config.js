const mongoose = require('mongoose')

async function connection(){
    try {
        await mongoose.connect(process.env.MONGODB_URL);
        console.log("db connected")
    } catch (error) {
        console.log("db not connected")
    }
}
module.exports=connection;
