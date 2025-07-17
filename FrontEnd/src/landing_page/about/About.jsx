import React from 'react';
import Hero from './Hero';
import Team from './Team'

export default function About(){
    return(
        <div className="main mt-10 ">
            <div className="heading text-center font-semibold text-xl p-20">
                <p>We pioneered the discount broking model in India. <br /> Now, we are breaking ground with our technology.</p>
            </div>
            <hr/>
            <Hero/>
            <hr />
            <Team/>
        </div>
      

    

    );
}