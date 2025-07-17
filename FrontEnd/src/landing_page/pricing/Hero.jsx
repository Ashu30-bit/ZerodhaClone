import React from 'react';

export default function Hero(){
    return(
      <div className='main pt-30'>
                <div className="upper text-center mb-50">
                    <h1 className='text-5xl mb-4 text-stone-600'>Charges</h1>
                    <p className='text-xl text-stone-500'>List of all Charges and taxes</p>
                </div>

                <div className="lower flex justify-around ">
                    <div className="one text-center">
                        <img src='media/images/pricing0.svg'/>
                        <h1 className='text-3xl mb-4 text-stone-600'>Free equity delivery</h1>
                        <p className='text-m mb-4 text-stone-400'>All equity delivery investments (NSE, BSE), <br /> are absolutely free — ₹ 0 brokerage.</p>
                    </div>
                    <div className="two text-center">
                        <img src='media/images/other-trades.svg'/>
                        <h1 className='text-3xl mb-4 text-stone-600'>Intraday and F&O trades</h1>
                        <p className='text-m mb-4 text-stone-400'>Flat ₹ 20 or 0.03% (whichever is lower) per <br /> executed order on intraday trades across <br /> equity, currency, and commodity trades. Flat <br /> ₹20 on all option trades.</p>
                    </div>
                    <div className="three text-center">
                        <img src='media/images/pricing0.svg'/>
                        <h1 className='text-3xl mb-4 text-stone-600'>Free direct MF</h1>
                        <p className='text-m mb-4 text-stone-400'>All direct mutual fund investments are <br /> absolutely free — ₹ 0 commissions & DP <br /> charges.</p>
                    </div>
                </div>
      </div>
    );
    
}