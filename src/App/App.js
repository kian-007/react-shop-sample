import React from 'react';
import './App.css'; 
import Home from '../pages/home';
import About from '../pages/about';
import Contact from '../pages/contact';
import {
  BrowserRouter as Router,
  Routes,
  Route,
} from 'react-router-dom';


function App() {
  // console.log("PRODUCTS", PRODUCTS);
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About/>} />
          <Route path="/contact" element={<Contact/>} />
        </Routes>
      </div>
    </Router>    
  );
}

export default App;
