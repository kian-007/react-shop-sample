import React from 'react';
import './App.css';
import Layout from '../components/layout/layout';
import Home from '../pages/home/home';
import About from '../pages/about/about';
import Contact from '../pages/contact/contact';
import Blog from '../pages/blog/blog';
import ThemeContextProvider from '../contexts/themeContext';
import SingleProduct from '../components/singleProduct/singleProduct';
import {
  BrowserRouter as Router,
  Routes,
  Route,
} from 'react-router-dom';




function App() {
  // console.log("PRODUCTS", PRODUCTS);
  
  return (
    <ThemeContextProvider>
      <div className="App">
        <Router basename="/react-shop-sample">
          <Layout>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="*" element={<Home />} />
              <Route path="/product/:id" element={<SingleProduct />} />
              <Route path="/blog" element={<Blog />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
            </Routes>
          </Layout>
        </Router>
      </div>
    </ThemeContextProvider>
  );
}

export default App;
