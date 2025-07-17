
import React from 'react';
import SearchIcon from '@mui/icons-material/Search';
import { grey } from '@mui/material/colors';

export default function HEro(){
    return(
        <div className='main flex justify-around bg-blue-500/85 pt-15 pl-30 pr-30'>
            <div className="left">
                <p className='text-2xl text-white font-semibold mb-10'>Support Portal</p>
                <p className='text-white text-2xl mb-6'>Search for an answer or browse help topics to create a <br /> ticket</p>
              <div className="in bg-white pl-2 pr-5"><input placeholder='Eg: how do i activate F&O why is my order getting rejected ' className='bg-white w-xl h-15 focus:outline-none'/> <SearchIcon sx={{ color: grey[600] }}/></div>  
                <div className="links grid h-56 grid-cols-3 content-center gap-4 text-white -mt-15">
                    <div className="one"><a href=''>Track account opening</a></div>
                    <div className="two"><a href=''>Track account opening</a> </div>
                    <div className="three"><a href=''>Inraday marrgin</a></div>
                    <div className="four"><a href=''>Kite user manual</a></div>
                </div>
            </div>
            <div className="right text-white">
                <div className="link text-right text-xl text-white font-thin mb-20">
                    <a>Track ticket</a>
                </div>
                <div>
                    <p className='text-2xl text-white font-semibold mb-10'>Featured</p>
                    <ul>
                        <li className='p-3'>1. Quarterly Settlement of Funds - July 2025</li>
                        <li className='p-3'>2.Exclusion of F&O contracts on 8 securities from August 29, 2025</li>
                    </ul>
                </div>
            </div>

        </div>
    );
};