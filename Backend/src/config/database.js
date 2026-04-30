const mongoose = require("mongoose")
async function connectToDB(){
    try{await mongoose.connect(process.env.MONGO_URI);
    console.log("db CONNECTED");}
    catch(er){
        console.log(er)
    }
}
module.exports = connectToDB
