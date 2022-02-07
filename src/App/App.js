import React from 'react';
import './App.css'; 
import Layout from '../layout/layout';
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
    <div className="App">
      <Router>
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </Layout>
      </Router>
    </div>   
  );
}

export default App;
