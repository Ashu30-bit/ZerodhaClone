import React from 'react';
import Button from '@mui/material/Button';
import { Link } from 'react-router-dom';

export default function Hero(){
    return(
       <div className='main p-5 mb-5'>

            <div className='row text-center w-4xl ml-67'>

            <div className='img'>
                <img src='media/images/homeHero.png' alt='Hero Image' className='mb-7'/>
            </div>  

            <div className='cont'>
                <h1 className='mt-5 font-sans text-2xl font-medium'>Invest in everthig </h1>
                <p className='mb-5'>Online platform to invest in stocks, derivatives , mutual funds, and more.</p>
             <Link to="/Signup">  <Button variant="contained"  size="medium">Signup Now</Button></Link> 
            </div>

            </div>
       </div>
    );
}