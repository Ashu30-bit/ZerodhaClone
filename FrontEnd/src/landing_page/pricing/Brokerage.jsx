import React from 'react';


export default function Brokerage(){
    return(
       <div className='main'>
        <div className='t text-center mt-20 mb-30'> <p className='text-xl text-stone-600'><a href='' className='text-blue-500'>Calculate your cost upfront</a> using our brokerage calculator</p></div>

        <div className="H ml-47">
            <h1 className='text-stone-600 text-3xl '>Charges explained</h1>
        </div>

        <div className="main2 mt-10 flex justify-around  pl-30 pr-30 mb-20">
            
            <div className='left'>
                <div className='1 mb-6'>
                    <p className='text-stone-600 mb-3'>Securities/Commodities transaction tax</p> 

                    <p className='text-stone-400 text-xs'>Tax by the government when transacting on the exchanges. Charged as above on both buy <br /> and sell sides when trading <br /> equity delivery. Charged only on selling side when trading intraday or on F&O <br /> <br />

When trading at Zerodha, STT/CTT can be a lot more than the brokerage we charge. <br /> Important to keep a tab.</p>
                </div>
                 <div className='2 mb-6'>
                     <p className='text-stone-600 mb-3'>Transaction/Turnover Charges</p> 
                     <p className='text-stone-400 text-xs'>Charged by exchanges (NSE, BSE, MCX) on the value of your transactions. <br />

BSE has revised transaction charges in XC, XD, XT, Z and ZP groups to ₹10,000 per <br />crore w.e.f 01.01.2016. (XC and XD groups have been merged into a new group X w.e.f 01.12.2017) <br /><br />

BSE has revised transaction charges in SS and ST groups to ₹1,00,000 per crore of gross turnover.<br /><br />

BSE has revised transaction charges for group A, B and other non exclusive scrips (non-<br />exclusive scrips from group E, F, FC, G, GC, W, T) at ₹375 per crore of turnover on flat rate <br />basis w.e.f. December 1, 2022.<br /><br />

BSE has revised transaction charges in M, MT, TS and MS groups to ₹275 per crore of gross<br /> turnover. <br /> <br /></p>
                 </div>
                  <div className='3 mb-6'>
                    <p className='text-stone-600 mb-3'>Call & trade</p>
                    <p className='text-stone-400 text-xs'>Additional charges of ₹50 per order for orders placed through a dealer at Zerodha including <br /> auto square off orders.</p>
                  </div>
                   <div className='4 mb-6'>
                    <p className='text-stone-600 mb-3'>Stamp charges</p>
                    <p className='text-stone-400 text-xs'>Stamp charges by the Government of India as per the Indian Stamp Act of 1899 for <br /> transacting in instruments on the stock exchanges and depositories.</p>
                   </div>
                    <div className='5 mb-6'>
                        <p className='text-stone-600 mb-3'>NRI brokerage charges</p>
                        <ul className='text-stone-400 text-xs'>
                            <li>- ₹100 per order for futures and options.</li>
                            <li>- For a non-PIS account, 0.5% or ₹100 per executed order for equity (whichever is lower).</li>
                            <li>- For a PIS account, 0.5% or ₹200 per executed order for equity (whichever is lower).</li>
                            <li>- ₹500 + GST as yearly account maintenance charges (AMC) charges.</li>
                        </ul>
                    </div>
                     <div className='6 mb-6'>
                        <p className='text-stone-600 mb-3'>Account with debit balance</p>
                        <p className='text-stone-400 text-xs'>If the account is in debit balance, any order placed will be charged ₹40 per executed order <br /> instead of ₹20 per executed order.</p>
                     </div>
                      <div className='7 mb-6'>
                        <p className='text-stone-600 mb-3'>Charges for Investor's Protection Fund Trust (IPFT) by NSE</p>
                        <ul className='text-stone-400 text-xs'>
                            <li>- Equity and Futures - ₹10 per crore + GST of the traded value.</li>
                               <li>- Options - ₹50 per crore + GST traded value (premium value).</li>
                                  <li>- Currency - ₹0.05 per lakh + GST of <br /> turnover for Futures and ₹2 per lakh + GST of premium for Options.</li>
                        </ul>
                      </div>
                       <div className='8 mb-6'>
                        <p className='text-stone-600 mb-3'>Margin Trading Facility (MTF)</p>
                          <ul className='text-stone-400 text-xs'>
                            <li>- MTF Interest: 0.04% per day (₹40 per lakh) on the funded amount. The interest is applied <br /> from T+1 day until the day MTF stocks are sold.</li>
                               <li>- MTF Brokerage: 0.3% or Rs. 20/executed order, whichever is lower.</li>
                                  <li>- MTF pledge charge: ₹15 + GST per pledge and unpledge request per ISIN.</li>
                        </ul>
                       </div>
            </div>
           

            <div className="right mb-6">
               <div className='1'>
                 <p className='text-stone-600 mb-3'>GST</p> 
                 <p className='text-stone-400 text-xs'>Tax levied by the government on the services rendered. 18% of ( brokerage + SEBI charges <br /> + transaction charges) <br /> <br /></p>

               </div>
                 <div className='2 mb-6'>
                    <p className='text-stone-600 mb-3'>SEBI Charges</p>
                    <p className='text-stone-400 text-xs'>Charged at ₹10 per crore + GST by Securities and Exchange Board of India for regulating
                    <br/> the markets.</p>
                 </div>
                  <div className='3 mb-6'>
                    <p className='text-stone-600 mb-3'>DP (Depository participant) charges</p>
                    <p className='text-stone-400 text-xs'>₹15.34 per scrip (₹3.5 CDSL fee + ₹9.5 Zerodha fee + ₹2.34 GST) is charged on the trading <br /> account ledger when stocks are sold, irrespective of quantity. <br /><br />

Female demat account holders (as first holder) will enjoy a discount of ₹0.25 per transaction <br />on the CDSL fee.<br /><br />

Debit transactions of mutual funds & bonds get an additional discount of ₹0.25 on the CDSL<br /> fee.</p>
                  </div>
                   <div className='4 mb-6'>
                    <p className='text-stone-600 mb-3'>Pledging charges</p>
                    <p className='text-stone-400 text-xs'>₹30 + GST per pledge request per ISIN.</p>
                   </div>
                    <div className='5 mb-6'>
                        <p className='text-stone-600 mb-3'>AMC (Account maintenance charges)</p>
                        <p className='text-stone-400 text-xs'>For BSDA demat account: Zero charges if the holding value is less than ₹4,00,000. To learn <br /> more about BSDA, <a href='' className='text-blue-500'>Click here</a> <br /><br />

For non-BSDA demat accounts: ₹300/year + 18% GST charged quarterly (90 days). To learn <br /> more about AMC, <a href='' className='text-blue-500'>Click here</a></p>
                    </div>
                     <div className='6 mb-6'>
                        <p className='text-stone-600 mb-3'>Corporate action order charges</p>
                        <p className='text-stone-400 text-xs'>₹20 plus GST will be charged for OFS / buyback / takeover / delisting orders placed through <br /> Console.</p>
                     </div>
                      <div className='7 mb-6'>
                        <p className='text-stone-600 mb-3'>Off-market transfer charges</p>
                        <p className='text-stone-400 text-xs'>₹25 per transaction.</p>
                      </div>
                       <div className='8 mb-6'>
                        <p className='text-stone-600 mb-3'>Physical CMR request</p>
                        <p className='text-stone-400 text-xs'>First CMR request is free. ₹20 + ₹100 (courier charge) + 18% GST for subsequent requests.</p>
                       </div>
                          <div className='9 mb-6'>
                            <p className='text-stone-600 mb-3'>Payment gateway charges</p>
                            <p className='text-stone-400 text-xs'>₹9 + GST (Not levied on transfers done via UPI)</p>
                          </div>
                             <div className='10 mb-6'>
                                <p className='text-stone-600 mb-3'>Delayed Payment Charges</p>
                                <p className='text-stone-400 text-xs'>Interest is levied at 18% a year or 0.05% per day on the debit balance in your trading account. <br /><a href='' className='text-blue-500'>Learn more.</a></p>
                             </div>
                               
            </div>
         </div>
         <div className="desc ml-50 pb-25">
            <p  className='text-stone-600 mb-2'>Disclaimer</p>
            <p className='text-stone-400  text-xs'>For Delivery based trades, a minimum of ₹0.01 will be charged per contract note. Clients who opt to receive physical contract notes will be charged ₹20 per contract note plus courier charges. <br /> Brokerage will not exceed the rates specified by SEBI and the exchanges. All statutory and regulatory charges will be levied at actuals. Brokerage is also charged on expired, exercised, and <br />assigned options contracts. Free investments are available only for our retail individual clients. Companies, Partnerships, Trusts, and HUFs need to pay 0.1% or ₹20 (whichever is less) as delivery<br /> brokerage. A brokerage of 0.25% of the contract value will be charged for contracts where physical delivery happens. For netted off positions in physically settled contracts, a brokerage of 0.1%<br /> will be charged.</p>
         </div>
        </div>
      
       
    )
}