import React from 'react';
import './App.css';
import Home from './components/Home';
import Products from './components/Products';
import Visit from './components/Visit';
import About from './components/About';
import Contact from './components/Contact';
import Login from './components/Login';



import { HashRouter,Routes,Route } from 'react-router-dom';

function App() {


  return (
    <>
      
       <HashRouter> <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/Products" element={<Products/>}/>
        <Route path="/Visit" element={<Visit/>}/>
         <Route path="/About" element={<About/>}/>
         <Route path="/Contact" element={<Contact/>}/>

         <Route path="/Login" element={<Login/>}/>
        
        
        
        
        </Routes></HashRouter>
    </>
  );
}

export default App;
