import React from 'react';

export default function Awards(){
    return(
        <div className='flex justify-around items-end mt-30  '>

                <div className="">
                    <img src='media/images/largestBroker.svg' />
                </div>

                <div className="">
                <h1 className='text-4xl font-semibold mb-5'>Largest stock broker in India</h1>
                <p>2+ million Zerodha clients contribute to over 15% of all retail order <br /> 
                volumes India daily by trading and investing in: </p>

             <div className="flex justify-between mt-5">

                    <div className=" ">
                      <ul>
                      <li>- Futures And Options</li>
                      <li>- Commodity derivatives </li>
                      <li>- Currancy derivatives  </li>
                     </ul>
                    </div>

                    <div className=" ">
                    <ul>
                     <li>- Stocks & IPOs</li> 
                     <li>- Direct mutual funds</li> 
                     <li>- Bonds and Govt. Security</li> 
                    </ul>
                    </div>
              </div>
               <img src='media/images/pressLogos.png' alt='press' className='w-md mt-5' />
                </div>
            </div>
    );
}