
const User=require("../models/user");
const validate=require('../utils/validator');
const bcrypt=require("bcrypt");
const jwt=require("jsonwebtoken");
const redisClient=require("../config/redis");




const register=async (req,res)=>{

    try{
        validate(req.body);

        const {firstName,emailId,password}=req.body;
        req.body.password=await bcrypt.hash(password,10);
        

       const user= await User.create(req.body);
       const token=jwt.sign({_id:user._id,emailId:emailId,role:'user'},process.env.JWT_KEY,{expiresIn: 60*60});
        res.cookie('token',token,{maxAge: 60*60*1000});
        res.status(201).send("User Registered Successfully");

    }
    catch(err){
        res.status(400).send("Error: "+err);
    }
}
const login=async(req,res)=>{

    try{
        const {emailId,password}=req.body;
        if(!emailId){
            throw new Error("Email is required");
        }
        if(!password){
            throw new Error("Password is required");
        }
        const user=await User.findOne({emailId});

       const match= await bcrypt.compare(password,user.password);

       if(!match){
        throw new Error("Invalid Credentials");
       }
       const token=jwt.sign({_id:user._id,emailId:emailId,role:user.role},process.env.JWT_KEY,{expiresIn: 60*60});
        res.cookie('token',token,{maxAge: 60*60*1000});
        res.status(200).send("User Logged In Successfully");
    }
       catch(err){
        res.status(401).send("Error: "+err);
       }
    
    }
//logout
const logout=async(req,res)=>{

    try{

        //validate the token
        //token add kr redis ke blocklist me
        //cookies ko clear kr dena
        const {token}=req.cookies;
        const payload=jwt.decode(token);


        await redisClient.set(`token:${token}`,'Blocked');
        await redisClient.expireAt(`token:${token}`, payload.exp);


        res.cookie("token",null,{expires: new Date(Date.now())});
        res.send("User Logged Out Successfully");

    }
    catch(err){
        res.status(503).send("Error: "+err);
    }
}
const adminRegister=async(req,res)=>{

    try{
        
        validate(req.body);

        const {firstName,emailId,password}=req.body;
        req.body.password=await bcrypt.hash(password,10);
        

       const user= await User.create(req.body);
       const token=jwt.sign({_id:user._id,emailId:emailId,role:user.role},process.env.JWT_KEY,{expiresIn: 60*60});
        res.cookie('token',token,{maxAge: 60*60*1000});
        res.status(201).send("Admin Registered Successfully");

    }
    catch(err){
        res.status(400).send("Error: "+err);
    }
}

module.exports={register,login,logout,adminRegister};