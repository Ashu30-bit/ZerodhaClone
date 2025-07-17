import React from 'react';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import MenuIcon from '@mui/icons-material/Menu';
import { Link } from 'react-router-dom';

export default function Navbar(){
    return(
      <AppBar position="static" sx={{ backgroundColor: 'white', color: 'black' }} >
      <Toolbar className="flex justify-between">
      <Link to="/"><img src='media/images/logo.svg' alt='img' className='w-30 ml-20'/></Link>
        <div className='flex justify-around mr-20'>

        <div><Link to="/Signup"><Button color="inherit">Signup</Button></Link></div>  
         <div><Link to="/About"><Button color="inherit">About</Button></Link></div>  
         <div><Link to="/Product"><Button color="inherit">Product</Button></Link></div> 
          <div><Link to="/PricingPage"><Button color="inherit">Pricing</Button></Link></div>
          <div><Link to="/Support"><Button color="inherit">Support</Button></Link></div>
         <div className='ml-2 mt-0.5'><MenuIcon/></div> 

        </div>
      </Toolbar>
    </AppBar>
    );
}