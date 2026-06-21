const express=require("express");

const authRouter=express.Router();
//regester
//login
//logout
authRouter.post('/register',register);
authRouter.post('/login',login);
authRouter.post('/logout',logout);
authRouter.get('/getUser',getProfile);