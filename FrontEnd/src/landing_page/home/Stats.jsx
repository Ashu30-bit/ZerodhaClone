import React from 'react';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';

export default function Stats(){
    return(
        <div className='flex justify-around items-end mt-30 mb-30'>
            <div>
                <h1 className='text-3xl font-semibold mb-8'>Trust with confidence</h1>
                <div className='mb-5'>
                    <h2 className='font-medium text-lg '>Coustomer-first always</h2>
                    <p>Thats's why 1.3 crore coustomers trust Zerodha with &#8377; 3.5+ <br />
                     lakh crores wroth of equity investment.</p>
                </div>
                <div className='mb-5'>
                     <h2 className='font-medium text-lg '>No spam or gimmicks</h2>
                     <p>No gimmicks, spam, “gamification”, or annoying push <br /> notifications. High quality apps that you use at your pace, the <br /> way you like.</p>
                </div>
                <div className='mb-5'>
                     <h2 className='font-medium text-lg '>The Zerodha universe</h2>
                       <p>Not just an app, but a whole ecosystem. Our investments in <br /> 30+ fintech startups offer you tailored services specific to <br /> your needs.</p>
                </div>
                <div className='mb-5'>
                     <h2 className='font-medium text-lg '>Do better with money</h2>
                     <p>With initiatives like Nudge and Kill Switch, we don’t just <br /> facilitate transactions, but actively help you do better with <br /> your money.</p>
                </div>
            </div>
            <div>
                <img src='media/images/ecosystem.png' alt='img' className='w-lg'/>
                <div className='ml-20'>
                <a href='' className='text-blue-500'>Explore our products<ArrowForwardIcon/></a>
                &nbsp;  &nbsp;  &nbsp;  &nbsp;  &nbsp;  &nbsp;  &nbsp;  &nbsp;  &nbsp;  &nbsp;   &nbsp;
                <a href='' className='text-blue-500'>Try kite demo</a>
                </div>
            </div>
        </div>
    );
}