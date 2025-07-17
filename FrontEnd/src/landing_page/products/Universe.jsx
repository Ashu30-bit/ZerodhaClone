import React from 'react';
import Button from '@mui/material/Button';
  
export default function Universe(){
    return(
  <div className="main text-center">
    <div className="headtext"></div>
    <div className='imgtext'>
        <div className='imgOne flex justify-around p-10'>
                <div className=' text-center'>
                    <img src="media/images/zerodhaFundhouse.png" alt="" className='w-50 mb-5 ml-17'/>
                    <p>Our asset management venture<br/>
                       that is creating simple and transparent index <br />
                       funds to help you save for your goals.</p>
                </div>

                <div className=' text-center'>
                     <img src="media/images/sensibullLogo.svg" alt="" className='w-50 mb-5 ml-20' />
                     <p>Options trading platform that lets you <br />
                        create strategies, analyze positions, and examine <br />
                        data points like open interest, FII/DII, and more.
                     </p>

                </div>

                <div className=' text-center'>
                     <img src="media/images/goldenpiLogo.png" alt=""  className='w-40 mb-5 ml-6'/>
                     <p>Investment research platform <br />
                        that offers detailed insights on stocks, <br />
                        sectors, supply chains, and more.</p>
                </div>
        </div>

        <div className='imgTwo flex justify-around p-10'>
                <div className=' text-center'>
                     <img src="media/images/streakLogo.png" alt="" className='w-40 mb-5 ml-6' />
                     <p>Systematic trading platform <br />
                        that allows you to create and backtest <br />
                        strategies without coding.</p>
                </div>
                <div className=' text-center'>
                     <img src="media/images/smallcaseLogo.png" alt="" className='w-50 mb-5 ml-6' />
                     <p>Thematic investing platform <br />
                        that helps you invest in diversified <br />
                        baskets of stocks on ETFs.</p>
                </div>
                <div className=' text-center '>
                     <img src="media/images/dittoLogo.png" alt="" className='w-40 mb-5 ml-6'/>
                     <p>Personalized advice on life <br />
                        and health insurance. No spam <br />
                        and no mis-selling.</p>
                </div>
        </div>
    </div>
    <div className='m-20'>
            <Button variant="contained" >Sign up for free</Button>
    </div>
      
  </div>
    )
}