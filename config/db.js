const mongoose = require('mongoose')

mongoose.connect(process.env.DBconnectionString).then(()=>{
    console.log("Mongodb Connected....");
})
.catch(err=>{
    console.log("MongoDB connection error"+err);  
})