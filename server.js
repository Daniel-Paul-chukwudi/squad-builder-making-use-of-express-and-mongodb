require('dotenv').config()
const express = require('express')
const PORT = process.env.PORT
const db = process.env.db
const mongoose = require('mongoose')
const router = require('./routes/router')

const app = express()

app.use(express.json())
app.use('/api/v1',router)



const dbs = mongoose.connect(db).then(()=>{
    console.log("DB connection successful");
    app.listen(PORT,()=>{
    console.log(`Server if running on PORT: ${PORT} yeahhhh boiiii`);
})
}).catch((error)=>{
    console.log("Error connecting to DB",error.message);
})
