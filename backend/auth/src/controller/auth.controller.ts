import type {Request, Response,NextFunction} from 'express';
import { checkOtpCooldown, validateLogin, validateRegisteration, validateUserRegisteration, verifyOtp } from '../utils/validation/auth.helper.js';
import {prisma} from '../utils/prisma/index.js'; 
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { NotFoundError, ValidationError } from '../../../utils/error-handler/index.js';
import { sendOtp } from '../utils/validation/auth.helper.js';
import { setCookie } from '../utils/cookies/setCookie.js';
export const UserRegisteration=async (req: Request, res: Response, next: NextFunction) => {
    try{
        validateUserRegisteration(req.body,"user");
        const {firstName,lastName,email,password,phone,address}=req.body;
        const exist=await prisma.user.findUnique({
            where:{
                email
            }
        });
        if(exist){
            return next(new ValidationError("User already exists"));
        }
        await checkOtpCooldown(email,next);
        await sendOtp(firstName+" "+lastName,email,"otp_verification");
        res.status(201).json({
            status:"success",
            message:"OTP sent to email"
        });
    }catch(err){
        return next(new ValidationError(err instanceof Error ? err.message : "Unknown error"));
    }
}
export const SellerRegisteration=async (req: Request, res: Response, next: NextFunction) => {

    try{
        validateRegisteration(req.body,"seller");
        const {name,email,password,phone,address}=req.body;
        const exist=await prisma.seller.findUnique({
            where:{
                email
            }
        });
        if(exist){
            return next(new ValidationError("Seller already exists"));
        }
        await checkOtpCooldown(email,next);
        await sendOtp(name,email,"otp_verification");
        res.status(201).json({
            status:"success",
            message:"OTP sent to email"
        });
        
    }catch(err){
        return next(new ValidationError(err instanceof Error ? err.message : "Unknown error"));
    }
}
export const verifyUser=async(req: Request, res: Response, next: NextFunction)=>{
    try{
        const {email,otp,password,firstName,lastName,phone,address}=req.body;
        if(!email || !otp){
            return next(new ValidationError("Email and OTP are required"));
        }
        await verifyOtp(email,otp,next);
        const hashedPassword=await bcrypt.hash(password,10);
        await prisma.user.create({
            data:{
                firstName,
                lastName,
                email,
                password:hashedPassword,
                phone,
                address
            } 
        });
        res.status(201).json({
            status:"success",
            message:"User registered successfully"
        });
    }catch(err){
        return next(new ValidationError(err instanceof Error ? err.message : "Unknown error"));
    }
}
export const UserLogin=async(req: Request, res: Response, next: NextFunction)=>{
    try{
        validateLogin(req.body,"user");
        const {email,password}=req.body;
        const user=await prisma.user.findUnique({
            where:{
                email   
            }
        });
        if(!user){
            return next(new NotFoundError("Invalid email or password"));
        }
        const isMatch=await bcrypt.compare(password,user.password);
        if(!isMatch){
            return next(new ValidationError("Invalid email or password"));
        }
        const accessToken=jwt.sign({
            id:user.id,
            role:"user"
        }, process.env.ACCESS_TOKEN_SECRET as string, { expiresIn: '1h' });
        const refreshToken=jwt.sign({
            id:user.id,
            role:"user"
        }, process.env.REFRESH_TOKEN_SECRET as string, { expiresIn: '7d' });
        setCookie(res,"access_token",accessToken);
        setCookie(res,"refresh_token",refreshToken);
        res.status(200).json({
            status:"success",
            message:"User logged in successfully"
        });
    }catch(err){
        return next(new ValidationError(err instanceof Error ? err.message : "Unknown error"));
    }
}