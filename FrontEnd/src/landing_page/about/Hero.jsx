import React from 'react';

export default function Hero(){
    return(
        <div className='Hero flex justify-around p-20 text-stone-600 font-semibold text-s'>
       <div className='textOne ml-30 '>
        We kick-started operations on the 15th of August, 2010 <br />
        with the goal of breaking all barriers that traders and<br />
         investors face in India in terms of cost, support, and<br />
          technology. We named the company Zerodha, a <br />
          combination of Zero and "Rodha", the Sanskrit word for<br />
           barrier.<br /><br />

Today, our disruptive pricing models and in-house<br />
 technology have made us the biggest stock broker in <br />
 India.<br /><br />

Over 1.6+ crore clients place billions of orders every year <br />
through our powerful ecosystem of investment<br />
 platforms, contributing over 15% of all Indian retail <br />
trading volumes.<br />


       </div>
       <div className="textTwo mr-30 ">
        In addition, we run a number of popular open online <br />
         educational and community initiatives to empower retail<br />
          traders and investors.<br /><br />

<a href='' className='text-sky-600'>Rainmatter</a>, our fintech fund and incubator, has invested<br />
 in several fintech startups with the <br />
 goal of growing the Indian capital markets.<br />

And yet, we are always up to something new every day.<br />
 Catch up on the latest updates on our <a href='' className='text-sky-600'>blog</a> or see what <br />
 the media is <a href='' className='text-sky-600'>saying about us </a>or learn more about our <br />
 business and product <a href='' className='text-sky-600'>philosophies.</a><br />
       </div>
        </div>
    );
};