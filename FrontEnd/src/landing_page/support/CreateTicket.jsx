
import React from 'react';

export default function CreateTicket(){
    return(
        <div className="main pl-40 pr-40">
            <div className="h">
                <h className="text-stone-500 text-2xl font-semibold">To create a ticket, select a relevant topic</h>
            </div>
            <div className="ticket mt-10">
                <div className="one  flex justify-between">
                    <div  className='p-10'>
                     <span> <a href=''> Account Opening</a></span>  
                        <ul className='mt-5 text-blue-500'>
                          <li><a href=''>Resident individual</a></li>   
                           <li><a href=''>Minor</a></li>   
                            <li><a href=''>Non Resident Indian (NRI)</a></li>   
                             <li><a href=''></a>Company, Partnership, HUF and LLP</li>   
                              <li><a href=''>Glossary</a></li>   
                        </ul>
                    </div>
                    <div  className='p-10'>
                          <span><a href=''> Your Zerodha Account</a></span>
                        <ul  className='mt-5 text-blue-500'>
                          <li><a href=''>Your Profile</a></li>   
                           <li><a href=''>Account modification</a></li>   
                            <li><a href=''>Client Master Report (CMR) and Depository Participant (DP)</a></li>   
                             <li><a href=''>Nomination</a></li>   
                              <li><a href=''>Transfer and conversion of securities</a></li>   
                        </ul>
                    </div>
                    <div  className='p-10'>
                          <span><a href=''> Kite</a></span>
                        <ul  className='mt-5 text-blue-500'>
                          <li><a href=''>IPO</a></li>   
                           <li><a href=''>Trading FAQs</a></li>   
                            <li><a href=''>Margin Trading Facility (MTF) and Margins</a></li>   
                             <li><a href=''>Charts and orders</a></li>   
                              <li><a href=''>Alerts and Nudges</a></li>   
                              <li><a href=''>General</a></li>   
                        </ul>
                    </div>
                </div>
                <div className="two  flex justify-between">
                    <div  className='p-10'>
                         <span><a href=''>  Funds</a></span>
                        <ul  className='mt-5 text-blue-500'>
                          <li><a href=''>Add money</a></li>   
                           <li><a href=''>Withdraw money</a></li>   
                            <li><a href=''>Add bank accounts</a></li>   
                             <li><a href=''>eMandates</a></li>   
                              
                        </ul>
                    </div>
                    <div  className='p-10'>
                         <span><a href=''> Console</a></span>
                        <ul  className='mt-5 text-blue-500'>
                          <li><a href=''>Portfolio</a></li>   
                           <li><a href=''>Corporate actions</a></li>   
                            <li><a href=''>Funds statement</a></li>   
                             <li><a href=''>Reports</a></li>   
                              <li><a href=''>Profile</a></li>  
                               <li><a href=''>Segments</a></li>   
                        </ul>
                    </div>
                    <div className='p-10'>
                        <span><a href='' className=''> Coin</a></span>
                        <ul  className='mt-5 text-blue-500'>
                             <li><a href=''>National Pension Scheme (NPS)</a></li>  
                          <li><a href=''>Mutual funds</a></li>   
                           <li><a href=''>Fixed Deposit (FD)</a></li>   
                            <li><a href=''>Features on Coin</a></li>   
                             <li><a href=''>Payments and Orders</a></li>   
                              <li><a href=''>General</a></li>   
                        </ul>
                    </div>
                </div>
                
            </div>
        </div>
    );
};