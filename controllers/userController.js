const Users = require('../models/userModel')
const jwt = require('jsonwebtoken')
//USER REGISTRATION
exports.userRegister=async(req,res)=>{
    console.log("Inside Register method");
    console.log(req.body);
    const{username,email,password}=req.body
    try{
        const existingUser = await Users.findOne({email})
    if(existingUser){
        res.status(402).json({message:"User already existing"})
    }
    else{
        const newUser = new Users({username,email,password})
        await newUser.save()
        res.status(200).json({message:"Register successful",newUser})
    
    }
    }catch(err){
        res.status(500).json("Server Err"+err)
    }
    
}
//USER LOGIN
exports.userLogin=async(req,res)=>{
    console.log("Inside Login method");
    console.log(req.body);
    const{email,password}=req.body
    try{
        const existingUser = await Users.findOne({email})
    if(existingUser){
         if(existingUser.password==password){
            // token generation
            const token = jwt.sign({userMail:existingUser.email,role:existingUser.role},process.env.jwtKey)
            console.log(token);
            //token send to client
            res.status(200).json({message:"Login successful",existingUser})
            //token:token
    }
    else{
        
        res.status(401).json("password Mismatch!")
    
    }
    }else{
        
        res.status(404).json("User not found!")
    }

}catch(err){
        res.status(500).json("Server Err"+err)
    }
    
}
exports.googleLogin=async(req,res)=>{
    const{username,email,password,photo}=req.body
    try{
        const existingUser = await Users.findOne({email})
    if(existingUser){
        //token generation
        const token = jwt.sign({userMail:existingUser.email,role:existingUser.role},process.env.jwtKey)
            console.log(token);
            //token send to client
            res.status(200).json({existingUser,token})
    }
    else{
     const newUser = new Users({username,email,password,profile:photo})

        await newUser.save()
    
        //token generation
        const token = jwt.sign({userMail:newUser.email,role:newUser.role},process.env.jwtKey)
            console.log(token);
            //token send to client
            res.status(200).json({existingUser:newUser,token})
            //token:token
    }
    }catch(err){
        res.status(500).json("server Err"+err)
    }


    }



