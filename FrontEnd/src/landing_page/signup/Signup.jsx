import React from 'react';

export default function Signup() {
    return(
       <div className="main text-center mb-30">

        <div className="headings mt-5">
            <h6 className='text-5xl p-5 text-gray-700 font-semibold'>Open a free demat and trading account online</h6>
            <h5 className='text-3xl p-5 text-gray-500'>Start investing brokerage free and join a community of 1.6+ crore investors and traders</h5>
        </div>

        <div className="main2 w-full flex justify-center  ">
            <div className="img w-1/3 p-5 mr-60">
                <img src='media/images/account_open1.svg'/>
            </div>
            <div className="signup p-5 flex flex-col gap-2 mt-20 text-left">
                <h5 className='text-3xl text-gray-700 font-semibold'>Signup now</h5>
                <h3 className='text-m text-gray-400 font-semibold'>Or track your existing application</h3>
                <input type='text' placeholder='Enter your mobile number' className='border w-70 text-center h-10 shadow-xl'/>
                <button className='border bg-blue-400 w-25 h-10 text-white  hover:bg-black  '>Get OTP</button>
                <p></p>
            </div>
        </div>
       </div>
    );
}