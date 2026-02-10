import express from "express";
import cors from "cors";
import rateLimit from "express-rate-limit";
import router from "./src/routes/auth.route.js";
const app=express();
app.use(express.json());
app.use(cors({
    origin:"http://localhost:3000",
    credentials:true,
    methods:["GET","POST","PUT","DELETE"],
    allowedHeaders:["Content-Type","Authorization"]
}));
const limiter=rateLimit({
    windowMs:15*60*1000,
    max:1000,
    message:"Too many requests from this IP, please try again after 15 minutes"
});
app.use(limiter);
app.get('/',(req,res)=>{
    res.json({
        status:"success",
        data:"Auth service is running"
    });
});
app.use('/auth', router);
export default app;