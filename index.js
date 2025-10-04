// 1. load .env file 

require('dotenv').config() 

// install express variable 

const express = require('express')

// import cors 

const cors = require('cors')
require('./config/connection')
// import router 
const router = require('./routes/router')

// to create application use express

const goldenPlatterServer = express()

// after create express app 

goldenPlatterServer.use(cors())
goldenPlatterServer.use(express.json())
goldenPlatterServer.use(router)

// use

const PORT = 3000 || process.env.PORT

goldenPlatterServer.listen(PORT,()=>{
    console.log('Server running on the port' + PORT);
    
})

goldenPlatterServer.get('/',(req,res)=>{
    res.send("Welcome to GoldenPlatterServer")
})

