import React from 'react';
import TwitterIcon from '@mui/icons-material/Twitter';
import FacebookIcon from '@mui/icons-material/Facebook';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import InstagramIcon from '@mui/icons-material/Instagram';

export default function Footer(){
    return(
        <div className="main p-20 bg-stone-50 border-t-1 border-black">

            <div className="upper flex justify-around mb-10">
                 <div className="one">
                    <div className="img">
                        <img src='media/images/logo.svg' alt='img' className='w-30 mb-5'/>
                    </div>
                    <div className="text mb-4 text-sm">
                        <p>	&#169; 2010-2024, Not Zerodha Broking Ltd. <br /> All rights reserved</p>
                    </div>
                    <div className="social flex">
                        <div className="t p-2"> <TwitterIcon /> </div>
                        <div className="f p-2"> < FacebookIcon /> </div>
                        <div className="i p-2"><InstagramIcon/></div>
                        <div className="l p-2"><LinkedInIcon/></div>
                    </div>
                 </div>
                 <div className="two">
                    <h1 className='font-medium'>Company</h1>
                    <ul className='text-sm text-stone-500'>
                        <li><a href=''>About</a></li>
                        <li><a href=''>Products</a></li>
                        <li><a href=''>Pricing</a></li>
                        <li><a href=''>Referral programme</a></li>
                        <li><a href=''>Careers</a></li>
                        <li><a href=''>Zerodha.tech</a></li>
                        <li><a href=''>Press & media</a></li>
                        <li><a href=''>Zerodha cares (CRS)</a> </li>
                    </ul>
                 </div>
                 <div className="three">
                     <h1 className='font-medium'>Support</h1>
                    <ul className='text-sm text-stone-500'>
                        <li><a href=''>Contact</a></li>
                        <li><a href=''>Support portal</a></li>
                        <li><a href=''>Z-connect blog</a></li>
                        <li><a href=''>List of charges</a></li>
                        <li><a href=''>Download & resources</a></li>
                        
                    </ul>
                 </div>
                 <div className="four">
                       <h1 className='font-medium'>Account</h1>
                    <ul className='text-sm text-stone-500'>
                        <li><a href=''>Open an account</a></li>
                        <li><a href=''>Fund transfer</a></li>
                        <li><a href=''>60 days challenge</a></li>
                    </ul>
                 </div>
            </div>

            <div className="lower p-20">
                <p className='text-xs text-stone-400'>Zerodha Broking Ltd.: Member of NSE, BSE​ &​ MCX – SEBI Registration no.: INZ000031633 CDSL/NSDL: Depository services through Zerodha Broking Ltd. – SEBI Registration no.: IN-DP-431-2019 Commodity Trading through <br /> Zerodha Commodities Pvt. Ltd. MCX: 46025; NSE-50001 – SEBI Registration no.: INZ000038238 Registered Address: Zerodha Broking Ltd., #153/154, 4th Cross, Dollars Colony, Opp. Clarence Public School, J.P Nagar 4th <br /> Phase, Bengaluru - 560078, Karnataka, India. For any complaints pertaining to securities broking please write to complaints@zerodha.com, for DP related to dp@zerodha.com. Please ensure you carefully read the Risk <br /> Disclosure Document as prescribed by SEBI | ICF <br /><br />

Procedure to file a complaint on SEBI SCORES: Register on SCORES portal. Mandatory details for filing complaints on SCORES: Name, PAN, Address, Mobile Number, E-mail ID. Benefits: Effective Communication, Speedy redressal of the grievances <br /><br />

Smart Online Dispute Resolution | Grievances Redressal Mechanism <br /><br />

Investments in securities market are subject to market risks; read all the related documents carefully before investing. <br /><br />

Attention investors: 1) Stock brokers can accept securities as margins from clients only by way of pledge in the depository system w.e.f September 01, 2020. 2) Update your e-mail and phone number with your stock broker / <br />depository participant and receive OTP directly from depository on your e-mail and/or mobile number to create pledge. 3) Check your securities / MF / bonds in the consolidated account statement issued by NSDL/CDSL <br /> every month. <br /><br />

"Prevent unauthorised transactions in your account. Update your mobile numbers/email IDs with your stock brokers. Receive information of your transactions directly from Exchange on your mobile/email at the end of the <br /> day. Issued in the interest of investors. KYC is one time exercise while dealing in securities markets - once KYC is done through a SEBI registered intermediary (broker, DP, Mutual Fund etc.), you need not undergo the same <br />process again when you approach another intermediary." Dear Investor, if you are subscribing to an IPO, there is no need to issue a cheque. Please write the Bank account number and sign the IPO application form to <br />authorize your bank to make payment in case of allotment. In case of non allotment the funds will remain in your bank account. As a business we don't give stock tips, and have not authorized anyone to trade on behalf of <br />others. If you find anyone claiming to be part of Zerodha and offering such services, please create a ticket here.</p>
            </div>

        </div>
    );
}