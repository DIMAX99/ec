"use client";

import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import {useForm} from "react-hook-form";
import axios,{AxiosError} from "axios";
import { useMutation } from "@tanstack/react-query";

type FormData = {
	firstName: string;
	lastName: string;
	email: string;
	phone: string;
	address: string;
	password: string;
};

export default function RegisterPage() {
	const [showPassword, setShowPassword] = useState(false);
	const [userData, setUserData] = useState<FormData|null>(null);
	const [otp, setOtp] = useState(["", "", "", "", "", ""]);
	const [canResend, setCanResend] = useState(false);
	const [timer, setTimer] = useState(60);
	const [showOtp, setShowOtp] = useState(false);
	const inputRefs = useRef<(HTMLInputElement | null)[]>([]);
	const {register, handleSubmit, formState: { errors }} = useForm<FormData>();
	const router = useRouter();

	const startResendTimer=()=>{
		const interval=setInterval(()=>{
			setTimer((prev)=>{
				if(prev <= 1) {
					clearInterval(interval);
					setCanResend(true);
					return 0;
				}
				return prev - 1;
			})
		},1000);
	}

	const signupMutation=useMutation({
		mutationFn:async(data:FormData)=>{
			const response=await axios.post(`${process.env.NEXT_PUBLIC_API_URL}/api/auth/user-register`, data);
			return response.data;
		},
		onSuccess:(_,formData)=>{
			setUserData(formData);
			setShowOtp(true);
			setCanResend(false);
			setTimer(60);
			startResendTimer();
		},
	})
	const verifyOtpMutation=useMutation({
		mutationFn:async(otp:string[])=>{
			if(!userData) throw new Error("User data not found");
			const response=await axios.post(`${process.env.NEXT_PUBLIC_API_URL}/api/auth/verify-user`, {...userData, otp:otp.join("")});
			return response.data;
		},
		onSuccess:()=>{
			router.push("/auth/login");
		}
	})
	const onSubmit = (data: FormData) => {
		console.log(data);
		signupMutation.mutate(data); 
	};

	const handleOtpChange=(index:number, value:string)=>{
		if(!/^[0-9]?$/.test(value)) return;
		const newOtp=[...otp];
		newOtp[index]=value;
		setOtp(newOtp);
		if(value && index < inputRefs.current.length-1) {
			inputRefs.current[index+1]?.focus();
		}
	};
	const handleOtpKeyDown=(index:number, e: React.KeyboardEvent<HTMLInputElement>)=>{
		if(e.key === "Backspace" && !otp[index] && index > 0) {
			inputRefs.current[index-1]?.focus();
		}
	};
	const resendOtp=()=>{
	}
	return (
		<div className="bg-[#DFF754] w-full min-h-screen flex items-center justify-center p-4">
			<div className="bg-white p-8 border w-full max-w-3xl">
				<div className="flex justify-center items-center mb-8">
					<h1 className="text-2xl font-bold">Register</h1>
				</div>
				{!showOtp ? (
						<form onSubmit={handleSubmit(onSubmit)}>
				<div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-6">
					<div className="flex flex-col gap-2">
						<label htmlFor="firstName" className="font-medium">First name</label>
						<input
							type="text"
							id="firstName"
							placeholder="Enter your first name"
							className="border p-3 w-full focus:outline-none focus:border-gray-400"
							{...register("firstName",{required:"First name is required"})}
						/>
					</div>

					<div className="flex flex-col gap-2">
						<label htmlFor="lastName" className="font-medium">Last name</label>
						<input
							type="text"
							id="lastName"
							placeholder="Enter your last name"
							className="border p-3 w-full focus:outline-none focus:border-gray-400"
							{...register("lastName",{required:"Last name is required"})}
						/>
					</div>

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
						<label htmlFor="phone" className="font-medium">Phone</label>
						<input
							type="tel"
							id="phone"
							placeholder="Enter your phone number"
							className="border p-3 w-full focus:outline-none focus:border-gray-400"
							{...register("phone",{required:"Phone number is required", pattern:{value:/^\d{10}$/, message:"Invalid phone number"}})}
						/>
					</div>

					<div className="flex flex-col gap-2">
						<label htmlFor="address" className="font-medium">Address</label>
						<textarea
							id="address"
							placeholder="Enter your address"
							rows={2}
							className="border p-3 w-full resize-none focus:outline-none focus:border-gray-400"
							{...register("address",{required:"Address is required"})}
						/>
					</div>

					<div className="flex flex-col gap-2">
						<label htmlFor="password" className="font-medium">Password</label>
						<div className="relative">
							<input
								type={showPassword ? "text" : "password"}
								id="password"
								placeholder="Create a password"
								className="border p-3 w-full pr-20 focus:outline-none focus:border-gray-400"
								{...register("password",{required:"Password is required", minLength:{value:6, message:"Password must be at least 6 characters"}})}
							/>
							<button
								type="button"
								onClick={() => setShowPassword((prev) => !prev)}
								className="absolute right-3 top-1/2 -translate-y-1/2 text-sm font-medium text-gray-600 hover:text-gray-900"
								aria-label={showPassword ? "Hide password" : "Show password"}
							>
								{showPassword ? "Hide" : "Show"}
							</button>
						</div>
					</div>
				</div>
				<div className="mb-5">
					<button type="submit" className="bg-[#DFF754] border w-full p-3 font-semibold hover:bg-[#d0e84a] transition">
						Create account
					</button>
				</div>
				</form>
				):(
					<div>
						<p className="text-center text-gray-600 mb-4">Enter the 4-digit OTP sent to your email</p>
						<div className="flex justify-center gap-6">
						{otp?.map((digit,index)=>(
							<input key={index}
								type="text"
								maxLength={1}
								ref={(el)=>{
									if(el) inputRefs.current[index]=el;
								}}
								className="w-12 h-12 border text-center"
								onChange={(e)=>handleOtpChange(index,e.target.value)}
								onKeyDown={(e)=>handleOtpKeyDown(index,e)}
							/>
						))}
						</div>
						<button disabled={verifyOtpMutation.isPending} onClick={() => verifyOtpMutation.mutate(otp)} className="bg-[#DFF754] border w-full p-3 font-semibold hover:bg-[#d0e84a] transition mt-5 hover:cursor-pointer">
							{verifyOtpMutation.isPending ? "Verifying..." : "Verify OTP"}
						</button>
						<p className="flex justify-center m-2">
							{canResend ? (
								<button className="text-blue-500 hover:underline flex justify-center" onClick={resendOtp}>
									Resend OTP
								</button>
							):(
								<span className="text-gray-600">Resend OTP in {timer}s</span>
							)} 
						</p>
						{
							verifyOtpMutation?.isError && verifyOtpMutation.error instanceof AxiosError && (
								<p className="text-red-500 text-center mt-2">{verifyOtpMutation.error.response?.data?.message || "OTP verification failed"}</p>
						 )
						}
					</div>
				)}
				
				<div className="text-center">
					<p className="text-gray-600 mb-1">Already have an account?</p>
					<a href="/auth/login" className="text-blue-500 font-medium hover:underline">Login</a>
				</div>
			</div>
		</div>
	);
}
