import logo from './logo.svg';
import './App.css';

import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Product from './components/Product';
import Admin from './components/Admin';
import First from './components/First';
import { useState } from 'react';
import { Routes, Route } from 'react-router-dom';



function App() {
  const [isadmin, setAdmin] = useState(false)
  return (
    <div>

      <Navbar setAdmin={setAdmin}/>
      <First/>
      
      <Routes>
        <Route path='/User' element={<Product/>} />
         <Route path='/Admin' element={<Admin />} />
      </Routes>


<Footer/>

    </div>
  );
}

export default App;
