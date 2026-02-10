import e from "cors";
import { ValidationError } from "../../../../utils/error-handler/index.js";
import crypto from "crypto";
import {redis} from "../libs/redis/index.js";
import { sendMail } from "../libs/sendmail/index.js";
import type { NextFunction } from "express";

const emailRegex=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export const validateUserRegisteration=(
    data:any,
    userType:"user"
)=>{
    const {firstName,lastName,email,password,phone,address}=data;
    if(!firstName || !lastName || !email || !password || !phone || !address){
        throw new ValidationError("All fields are required");
    }    
    if(emailRegex.test(email)===false){
        throw new ValidationError("Invalid email format");
    }
    if(password.length<6){
        throw new ValidationError("Password must be at least 6 characters long");
    }
}
export const validateRegisteration=(
    data:any,
    userType:"seller"
)=>{
    const {name,email,password,phone,address}=data;
    if(!name || !email || !password || !phone || !address){
        throw new ValidationError("All fields are required");
    }    
    if(emailRegex.test(email)===false){
        throw new ValidationError("Invalid email format");
    }
    if(password.length<6){
        throw new ValidationError("Password must be at least 6 characters long");
    }
}
export const validateLogin=(
    data:any,
    userType:"seller"|"user"
)=>{
    const {email,password}=data;
    if(!email || !password){
        throw new ValidationError("Email and password are required");
    }
    if(emailRegex.test(email)===false){
        throw new ValidationError("Invalid email format");
    }
}

export const checkOtpCooldown=async(email:string,next:NextFunction)=>{
    const cooldown=await redis.get(`otp_cooldown:${email}`);
    if(cooldown){
        return next(new ValidationError("OTP was sent recently. Please wait before requesting a new one."));
    }
}

export const sendOtp=async(
    name:string,
    email:string,
    template:string
)=>{
    const otp=crypto.randomInt(100000,999999).toString();
    //store otp in redis with 5 minutes expiry
    await sendMail(email,"Verify Your email",template,{name,otp});
    await redis.set(`otp:${email}`,otp,'EX',300);
    await redis.set(`otp_cooldown:${email}`,'true','EX',60);
}
export const verifyOtp=async(email:string,otp:string,next:NextFunction)=>{
    const storedOtp=await redis.get(`otp:${email}`);
    if(storedOtp!==otp){
        throw new ValidationError("Invalid OTP");
    }
    await redis.del(`otp:${email}`);
}