const mongoose = require('mongoose')


const connectionString = process.env.connectionString

mongoose.connect(connectionString).then(res=>{
    console.log("MongoDB connection established with server...");
    
}).catch(err=>{
    console.log("Mongodb connection err" + err);
    
})
