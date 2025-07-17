import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import {BrowserRouter , Routes , Route} from 'react-router-dom';  // for routing have to import these from react router dom package(npm)
import './style.css';
import HomePage from './landing_page/home/HomePage';
import Signup from './landing_page/signup/Signup'
import PricingPage from './landing_page/pricing/PricingPage';
import Product from './landing_page/products/ProductsPage';
import Support from './landing_page/support/SupportPage'
import Navbar from './landing_page/Navbar';
import Footer from './landing_page/Footer';
import About from './landing_page/about/About';
import NotFound from './landing_page/NotFound';


createRoot(document.getElementById('root')).render(

<BrowserRouter>
<Navbar/>
<Routes>
  <Route path="/"              element={<HomePage/>}/>
   <Route path="/Signup"       element={<Signup/>}/>
    <Route path="/PricingPage" element={<PricingPage/>}/>
     <Route path="/Product"    element={<Product/>}/>
     <Route path="/Support"    element={<Support/>}/>
      <Route path="*"          element={<NotFound />}/>
         <Route path="/About"          element={<About />}/>
</Routes>
<Footer/>
</BrowserRouter>

);
