import React, { useState } from 'react';
import { Lock, Eye, EyeOff } from 'lucide-react';
export default function PasswordInput() {
    const [password, setpassword] = useState('');
    const [confirmpassword, setconfirmpassword] = useState('');
    return (
        <div>
            <div className='bg-white rounded-3xl  p-1 w-[80%] mb-1 mx-auto flex flex-row'>
                <Lock size={18} className='ml-2' />
                <input type="password" placeholder='Password' onChange={(event)=>{
                    setpassword(event.target.value)
                }} className='text-[#082050] ml-4 focus:placeholder:text-transparent focus:outline-0'
                />
                <Eye size={20} className='ml-8'/>
                </div>

            <div className='bg-white rounded-3xl p-1 w-[80%] mb-1 mx-auto flex flex-row'>
                <Lock size={18} className='ml-2' />
                <input type="Password" placeholder='Confirm Password' onChange={(event=>{
                    setconfirmpassword(event.target.value);
                })} className='text-[#082050] ml-4 focus:outline-0 focus:placeholder:text-transparent '
                />
                <Eye size={20} className='ml-8 '/>
            </div>
                
                    {confirmpassword !== '' && password !== confirmpassword &&(
                        <p className='text-red-500 text-xs ml-10 '>Password does not match!</p>
                    )}
        </div>

    );
}
