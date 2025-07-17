import React from 'react';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
  
export default function Hero(){
    return(
        <>
           <div className='main text-center p-20 '>
            <div className=' border-b-1 border-black p-20'>
            <h1 className="text-3xl font-semibold mb-2">Technology</h1>
            <p className='text-stone-500 mb-2 text-muted'>sleek,morden and intutive trading platforms</p>
            <p >check out our &nbsp;
                 <a className='text-blue-500 text-xs '>investment offerings
                    <ArrowForwardIcon/></a>
              </p>
              </div>
           </div>
     </>
    );
}