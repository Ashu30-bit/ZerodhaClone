import React from 'react';
import Button from '@mui/material/Button';
import { Link } from 'react-router-dom';

export default function OpenAccount(){
    return(
        <div className='main p-30 flex justify-center'>

            <div className='text-center w-4xl '>

            <div className='cont'>
                <h1 className='mt-5 font-sans text-2xl font-medium'>Open a Zerodha account </h1>
                <p className='mb-5 text-stone-500'>Mordern platform and apps, 0 investment, and flat 20 intraday and F&O trades.</p>
               <Link to="/Signup">  <Button variant="contained"  size="medium">Signup Now</Button></Link> 
            </div>
            
            </div>
       </div>
    );
}