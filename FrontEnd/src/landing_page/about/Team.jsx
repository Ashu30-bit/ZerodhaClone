import React from 'react';

export default function Team(){
    return(
       
        <div className='main flex justify-center m-20'>
            <div className="left text-center p-10 mr-10 ">
                <div className="img ">
                    <img src="media/images/nithinKamath.jpg" alt="img" className='rounded-full w-60'/>
                </div>
                <div className="text mt-4">
                    <p>Nithin Kamath</p>
                    <p>Founder,ceo</p>

                </div>

            </div>
            <div className="right p-10 ml-10">
                <h1 className='text-stone-600 text-xl font-semibold mb-10'>People</h1>

                <p className='text-stone-500'>Nithin bootstrapped and founded Zerodha in 2010 to overcome the <br />
                    hurdles he faced during his decade long stint as a trader. Today, <br />
                    Zerodha has changed the landscape of the Indian broking industry. <br /><br />

He is a member of the SEBI Secondary Market Advisory Committee <br />
(SMAC) and the Market Data Advisory Committee (MDAC). <br /><br />


Playing basketball is his zen. <br />

Connect on &nbsp;
           <a href='' className='text-sky-600'>Homepage /</a>
           <a href='' className='text-sky-600'>TradingQnA /</a>
           <a href='' className='text-sky-600'>Twitter</a>

          </p> 
  
            </div>
        </div>
    );
};