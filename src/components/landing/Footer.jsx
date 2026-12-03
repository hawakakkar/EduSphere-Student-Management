import React from "react";
import {Heart, ShieldCheck } from 'lucide-react';
import { FaLinkedin, FaYoutube,FaFacebook } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
export default function SignUp(){
    return(
        <div className=" bg-white w-full flex rounded-t-xl h-16">
            {/* First */}
            <div className="flex flex-row p-3 ml-12">
                <ShieldCheck size={40} className="text-[#082050]"/>
                <div>
                <h2 className="text-[#082050] font-bold text-xl">Secure & Reliable</h2>
                <p className="text-[#082050] text-xs">Your data is always safe with us.</p>
                </div>
            </div>

            <div className="text-[#082050] text-3xl text-center justify-center items-center ml-3 mt-3">|</div>
            {/* Second */}
            <div className="flex flex-row items-center justify-center ml-5">
                <Heart size={30} className="text-[#082050] mr-2"/>
                <div>
                    <h2 className="text-[#082050] font-bold text-xl">Powered by Your Name</h2>
                </div>
            </div>
            
            <div className="flex flex-row ml-64 gap-9 mt-5">
                <FaFacebook size={25}/>
                <FaXTwitter size={25}/>
                <FaLinkedin size={25}/>
                <FaYoutube size={25}/>
            </div>
            <div className="text-[#082050] text-3xl text-center justify-center items-center ml-8 mt-3">|</div>
            <p className="text-[#082050] text-xs mt-6 ml-4">
                2025 EduSphere: All rights reserved.
            </p>
            
        </div>
    )
}
