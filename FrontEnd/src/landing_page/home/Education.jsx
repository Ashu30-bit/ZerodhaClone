import React from 'react';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';

export default function Education() {
    return (  
         <div className='lower flex justify-around items-end mt-30'>
                   <div className="lLeft">
                       <img src='media/images/education.svg' alt='img' className='mb-5'/>
                   </div>
                   <div className="">
                     <h1 className='text-3xl font-semibold mb-6'>Free and open market education</h1>
                    <div className='mb-20'>
                       <p>We pioneered the concept of discount broking and price <br />trancparancy in india . flat fees and no hidden charges</p>
                       <a href='See pricing' className='text-blue-500'>versity<ArrowForwardIcon/></a> 
                    </div>
                    <div className='mb-15'>
                      <p>Trading Q&A, the most active trading and investment community in <br /> India for all your market related queries</p>
                      <a href='See pricing' className='text-blue-500'>TradingQ&A<ArrowForwardIcon/></a> 
                    </div>
                   </div>
               </div>
       
    );
}

