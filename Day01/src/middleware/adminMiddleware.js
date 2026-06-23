

const jwt=require("jsonwebtoken");
const user=require("../models/user");
const redisClient=require("../config/redis");
const adminMiddleware=async(req,res,next)=>{

    try{

        const{token}=req.cookies;

        if(!token){
            throw new Error("Unauthorized");
        }
        const payload= jwt.verify(token,process.env.JWT_KEY);
        const{_id}=payload;
        if(!_id){
            throw new Error("Invalid token");
        }
        const result=await user.findById(_id);
        if(payload.role!=='admin'){
            throw new Error("Unauthorized");
        }

        if(!result){
            throw new Error("User not found");
        }
        //redis ke block list me
        const IsBlocked=await redisClient.exists(`token:${token}`);

        if(IsBlocked){
            throw new Error("Token is blocked");
        }
        req.result=result;
        next();


    }
    catch(err){
        res.status(401).send("Error: "+err.message)
    }
}
module.exports=adminMiddleware;