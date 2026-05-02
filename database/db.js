require("dotenv").config()
const mongoose = require("mongoose")

const connectionDB = async()=>{
    try{
        await mongoose.connect(process.env.MONg_DB)
        console.log("mongoose is connected successfully");
        
    }catch(e){
        console.error("connection failed", e);
        process.exit(1)
    }
}

module.exports = connectionDB