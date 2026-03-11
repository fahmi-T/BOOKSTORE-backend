const jwt = require('jsonwebtoken')

const jwtMiddleware=(req,res,next)=>{
    console.log("Inside jwt Middleware");
   try{
     if(!req.headers.authorization){
        return res.status(401).json("Authorization header missing")
     }
     const token = req.headers.authorization.slice(7)
    const jwtVerification = jwt.verify(token,process.env.jwtKey)
    console.log(jwtVerification);//{ userMail: 'amal2gmail.com', role: 'BookStore User', iat: 1766402066 }
    req.payload = jwtVerification.userMail
    
   }
   catch(err){
    res.status(402).json("Authorization Error"+err)
   }
    
    next()
}
module.exports = jwtMiddleware