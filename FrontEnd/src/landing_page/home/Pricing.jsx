import React from 'react';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';

export default function Pricing(){
    return(
       <div className='main'>

        <div className='flex justify-around items-end'>
            <div className="Left">
                <h1 className='text-3xl font-semibold mb-5'>Unbeatable pricing</h1>
                <p>We pioneered the concept of discount broking and price <br />trancparancy in india . flat fees and no hidden charges</p>
                <a href='See pricing' className='text-blue-500'>See pricing <ArrowForwardIcon/></a> 
            </div>

     <div className="Right flex ">

         <div className="text-center border p-6 ">
         <h2 className="text-3xl font-semibold mb-3">₹0</h2>
         <p>Free equity delivery<br />and direct mutual funds</p>
         </div>

         <div className="text-center border p-10 ">
         <h2 className="text-3xl font-semibold">₹20</h2>
         <p>Intraday and F&amp;O</p>
         </div>

    </div>
 </div>
</div>
    );
}