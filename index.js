require('dotenv').config()

const express = require('express')
const cors = require('cors')
require('./config/db')
const router = require('./router/route')


const bookstoreServer = express()

 bookstoreServer.use(cors())
 bookstoreServer.use(express.json())
 //bookstoreServer.use(applicationMiddleware)
 bookstoreServer.use(router)

 //for file uploading
 bookstoreServer.use('/uploads',express.static('./uploads'))


const PORT = 3000 || process.env.PORT

bookstoreServer.get('/',(req,res)=>{
    res.json("bookstore server started...")
})

bookstoreServer.listen(PORT,()=>{
    console.log(`Book store server running on the port ${PORT}`);
})