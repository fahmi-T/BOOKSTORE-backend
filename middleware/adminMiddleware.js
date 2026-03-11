const jwt = require('jsonwebtoken')

const adminMiddleware=(req,res,next)=>{
    console.log("Inside admin JWT Middleware");
   try{
     if(!req.headers.authorization){
        return res.status(401).json("Authorization header missing")
     }
     const token = req.headers.authorization.slice(7)
    const jwtVerification = jwt.verify(token,process.env.jwtKey)
    console.log(jwtVerification);//{ userMail: 'amal2gmail.com', role: 'BookStore User', iat: 1766402066 }
    req.payload = jwtVerification.userMail
     req.role = jwtVerification.role
    if(req.role=="Admin"){
         next()
    }
    else{
    res.status(403).json("Authorization Error..only admin can access")

    }
   }
   catch(err){
    res.status(402).json("Authorization Error"+err)
   }
    
   
}
module.exports = adminMiddleware