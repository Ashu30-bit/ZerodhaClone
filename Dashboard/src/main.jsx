import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import {BrowserRouter , Routes , Route} from 'react-router-dom'
import './index.css'
import Apps from './Components/Apps';
import Home from './Components/Home';

createRoot(document.getElementById('root')).render(
     <BrowserRouter>
      <Routes>
        <Route path="/*" element={<Home />} />
      </Routes>
    </BrowserRouter>
)
