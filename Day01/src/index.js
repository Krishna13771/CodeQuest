const express=require('express');
const app=express();
require('dotenv').config();
const main=require('./config/db');
const cookieParser=require('cookie-parser');
const authRouter=require('./routes/userAuth');
const redisClient=require('./config/redis');
const userMiddleware=require('./middleware/userMiddleware');

app.use(express.json());
app.use(cookieParser());
app.use('/user',authRouter);

const InitalizeConnection=async()=>{

    try{

        await Promise.all([main(),redisClient.connect()]);
        console.log("Connected to DB ");
        app.listen(process.env.PORT,()=>{
            console.log("Server listening at port number:"+process.env.PORT);
        })
    }
    catch(err){
        console.log("Error: "+err);
}
}

InitalizeConnection();


// main()
// .then(async()=>{
//     app.listen(process.env.PORT,()=>{
//         console.log("Server listening at port number:"+process.env.PORT);
//     })
// })
// .catch(err=>console.log("Error Occured: "+err));
