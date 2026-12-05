import React, { useState } from 'react';
import PasswordInput from './PasswordInput';
import { FcGoogle } from 'react-icons/fc';
import { FaUser, FaChalkboardTeacher } from 'react-icons/fa';
import { ShieldCheck } from 'lucide-react';
import logo from '../../assets/37178.png'
import { FaMicrosoft, FaApple } from 'react-icons/fa';
import { User, Mail, ArrowRight } from 'lucide-react';
   export default function SignUpForm(){
    // Check fullName
    const [fullname, setfullname] = useState('');
    const pattern = /^[A-za-z\u0600-\u06FF\s]*$/;
    const [err, seterr] = useState(false);
    const change = (event) => {
        const value = event.target.value;
        pattern.test(value) ? setfullname(value) : null;
        pattern.test(value) ? (setfullname(value), seterr(false)) : seterr(true)
    }
    // Check Email
    const[Email, setEmail] = useState('');
    const patternEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const [errEmail, setErremail] = useState(false);
    const ChangeEmail =(event)=>{
        const emailValue = event.target.value;
        setEmail(emailValue);
        patternEmail.test(emailValue) ? setErremail(false) : setErremail(true);
    }
    const [nameerr, setnameerr] = useState('');
    return (
        <div className='bg-white/50 w-[27%] items-center justifry-cente rounded-4xl shadow-2xl shadow-black-50 float-right relative m-8'>
            <div>
                <img src={logo} className='justify-center items-center w-25 h-25 mx-auto' />
                <h2 className='text-[#082050] text-2xl font-bold text-center'>Sign Up to Your Account</h2>
                <p className='text-[#082050] text-xs text-center'>Fill in the details below to get started</p>
            </div>

            {/* Type */}
            <div className='flex flex-row justify-evenly m-1.5'>
                <div className='bg-white p-1 rounded-[30px] w-[26%] items-center flex flex-row gap-2'>
                    <FaUser size={20} />
                    <p className='text-[#082050] font-bold'>
                        Student
                    </p>
                </div>

                <div className='bg-white p-1 rounded-[30px] w-[26%] items-center flex flex-row gap-2'>
                    <FaChalkboardTeacher size={20} />
                    <p className='text-[#082050] font-bold'>
                        Teacher
                    </p>
                </div>

                <div className='bg-white p-1 rounded-[30px] w-[26%] items-center flex flex-row gap-2'>
                    <ShieldCheck size={20} />
                    <p className='text-[#082050] font-bold'>
                        Admin
                    </p>
                </div>
            </div>

            {/* Login */}
            <div>
                <div className='bg-white rounded-3xl flex flex-row p-1 w-[80%] mb-1 mx-auto '>
                    <User size={18} className='ml-2' />
                    <input type="text" placeholder='Full Name' value={fullname} onChange={change} className='text-[#082050] ml-4 focus:placeholder:text-transparent focus:outline-0' />
                </div>
                {
                    err ? <p className='text-xs text-red-600 ml-10'>Invalid full-Name</p> : null
                }

                <div className='bg-white rounded-3xl flex flex-row p-1 w-[80%] mb-1 mx-auto '>
                    <Mail size={18} className='ml-2'/>
                    <input type="text" placeholder='Email Address'  value={Email} onChange={ChangeEmail} className='text-[#082050] ml-4  focus:placeholder:text-transparent focus:outline-0'
                    />
                </div>
               {
                errEmail? <p className='text-xs text-red-500 ml-10'>Invalid Email</p>:null
               }
                <PasswordInput />

            </div>

            <div className='p-1 justify-center flex flex-row'>
                <input type="checkbox" className='p-10' />
                <p className='text-[#082050] text-xs font-bold ml-2'>I agree to the Terms & Conditions and Privacy Policy</p>
            </div>

            <div className='bg-[#082050] w-[80%] rounded-3xl mx-auto flex flex-col  items-center '>
                <button className='flex flex-row items-center'>
                    <User size={20} className='text-white' />
                    <a className='text-white pl-2' href='./components/auth/loginForm.jsx'>Creat Account</a>
                    <ArrowRight size={26} className='text-white pl-2' />
                </button>
            </div>
            <p className='text-[#082050] text-center text-xs font-bold mt-2'>or sign up with</p>

            {/* Boxes */}
            <div className='flex flex-row p-1 mt-1 justify-evenly'>
                <button className='bg-white  rounded-[30px] w-[26%]  justify-center items-center flex flex-row gap-2'>
                    <FcGoogle size={20} />
                    <p className='text-[#082050] font-bold'>
                        Google
                    </p>
                </button>

                <button className='bg-white p-1 rounded-[30px] w-[28%] items-center flex flex-row gap-2'>
                    <FaMicrosoft size={20} />
                    <p className='text-[#082050] font-bold'>
                        Microsoft
                    </p>
                </button>

                <button className='bg-white p-1 rounded-[30px] w-[26%]  items-center  flex flex-row gap-2'>
                    <FaApple size={20} />
                    <p className='text-[#082050] font-bold'>
                        Apple
                    </p>
                </button>
            </div>

            <div className='flex flex-row items-center justify-center mb-2.5'>
                <p className='text-[#082050] text-[15px]'>Already have an account?</p>
                <p className='text-[#082050] font-bold p-2'>Sign in</p>
            </div>
        </div>

        
    );

}
