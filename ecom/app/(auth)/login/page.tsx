"use client"
import {useForm} from "react-hook-form";
import { useState } from "react";
import { useRouter } from "next/navigation";
import axios,{AxiosError} from "axios";
import { useMutation } from "@tanstack/react-query";

type formData={
    email:string;
    password:string;
}

export default function LoginPage() {
    const {register,handleSubmit,formState:{errors}}=useForm<formData>();
    const router = useRouter();
    const onSubmit=(data:formData)=>{
        console.log(data);
        loginMutation.mutate(data);
    }
    const loginMutation=useMutation({
        mutationFn:async(data:formData)=>{
            const response=await axios.post(`${process.env.NEXT_PUBLIC_API_URL}/api/auth/user-login`, data,{withCredentials:true});
            return response.data;
        },
        onSuccess:(_,formData)=>{
            router.push("/");
        },
        onError:(error)=>{
            if(error instanceof AxiosError){
                alert(error.response?.data.message || "Login failed");
            }  
        }
    })
  return (
    <div className="bg-[#DFF754] w-full h-screen flex items-center justify-center p-4">
        <div className="bg-white p-10 border w-full max-w-md">
            <div className="flex justify-center items-center mb-8">
                <h1 className="text-2xl font-bold">Login</h1>
            </div>
            <form action="" onSubmit={handleSubmit(onSubmit)}>
                <div className="flex flex-col gap-6 mb-6">
                <div className="flex flex-col gap-2">
                    <label htmlFor="email" className="font-medium">Email</label>
                    <input 
                      type="email" 
                      id="email"
                      placeholder="Enter your email" 
                      className="border p-3 w-full focus:outline-none focus:border-gray-400"
                        {...register("email",{required:"Email is required", pattern:{value:/^[^\s@]+@[^\s@]+\.[^\s@]+$/, message:"Invalid email address"}})}
                    />
                </div>
                <div className="flex flex-col gap-2">
                    <label htmlFor="password" className="font-medium">Password</label>
                    <input 
                      type="password" 
                      id="password"
                      placeholder="Enter your password" 
                      className="border p-3 w-full focus:outline-none focus:border-gray-400"
                        {...register("password",{required:"Password is required", minLength:{value:6, message:"Password must be at least 6 characters"}})}
                    />
                </div>
            </div>
            <div className="mb-6">
                <button type="submit" disabled={loginMutation.isPending} className="bg-[#DFF754] border w-full p-3 font-semibold hover:bg-[#d0e84a] transition">
                  {loginMutation.isPending ? "Logging in..." : "Login"}
                </button>
            </div>
            </form>
            <div className="text-center">
                <p className="text-gray-600 mb-1">Don&apos;t have an account?</p>
                <a href="/auth/register" className="text-blue-500 font-medium hover:underline">Register</a>
            </div>
        </div>
    </div>
  );
}   