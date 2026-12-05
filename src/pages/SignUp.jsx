import React from 'react';
import { BookOpen, BarChart3, Trophy,} from 'lucide-react';
import SignUpForm from '../components/auth/SignUpForm';
import Footer from '../components/landing/Footer';
import logo from '../assets/37178.png'
import backgroundImage from'../assets/IMG-20261126-WA0015.jpg';
export default function SignUp() {
    return (
    //    ImageBackground
        <div style={{backgroundImage:`url(${backgroundImage})`}} className='min-h-screen bg-cover bg-center bg-no-repeat'>
              <SignUpForm/>
    {/* Start */}
            <div className='pt-6 pl-16'>

        <div className='flex items-center gap-3 '>
        <div className='text-[#082050] '>
        <img src={logo} className='w-24 h-24 mt-2'/>
        </div>
        <div>
            <h2 className='text-2xl text-[#082050] font-bold'>EduSphere</h2>
            <h3 className='text-[16px] text-[#082050] font-bold'>Smart Education Platform</h3>
        </div>
        </div>

        {/* Second */}
        
        <div className=' bg-blue-200 flex flex-row rounded-3xl w-[210px] mt-6'>
        <h2 className='text-[#0953CB] font-bold ml-2 '>Join Our Community</h2>
        </div>

       <h3 className='text-[#082050] font-bold text-3xl'>Creat Your Account</h3>
        <h2 className='text-[#0953CB] font-bold text-3xl'>Start Your Learning Jurney</h2>
        <h5 className='text-[#082050]  text-[14px]'>Be a part of our smart education platform and Unlock <br></br>endless learning opportunities.</h5>
        
      {/* Boxs */}
      <div className=' pt-4 flex flex-row '>

        <div className='inline-block rounded-lg  bg-white/70 text-center p-3 h-[20%] ml-5'>
        <BookOpen className='text-[#082050] w-full'/>
        <h2 className='font-bold text-xl'>Access</h2>
        <h3 className='text-xs'>Quality Courses</h3>
        </div>

        <div className='inline-block rounded-lg  bg-white/70 text-center p-3 h-[20%] ml-5'>
        <BarChart3 className='text-[#082050] w-full'/>
        <h2 className='font-bold text-xl '>Track Your</h2>
        <h3 className='text-xs'>Progress</h3>
        </div>

        <div className='inline-block rounded-lg  bg-white/70 text-center p-3 h-[20%] ml-5'>
        <Trophy className='text-[#082050] w-full'/>
        <h2 className='font-bold text-xl'>Achieve</h2>
        <h3 className='text-xs'>Your Goals</h3>
        </div>
      </div>
            </div>
            <Footer />
        </div>
         );
}
