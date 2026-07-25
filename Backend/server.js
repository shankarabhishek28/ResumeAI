require('dotenv').config();
const app = require('./src/app');
const connectToDB = require("./src/config/database");
const generateInterviewReport = require('./src/services/ai.service');

connectToDB();

const PORT=3000
app.listen(PORT,()=>{
    console.log('server is randing', PORT)
});