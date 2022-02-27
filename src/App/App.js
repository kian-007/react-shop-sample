import React from 'react';
import './App.css';
import {Home, About, Contact, Blog, SingleProduct, Layout} from '../components';
import ThemeContextProvider from '../contexts/themeContext';
import {
  BrowserRouter as Router,
  Routes,
  Route,
} from 'react-router-dom';





function App() {
  
  return (
    <ThemeContextProvider>
      <div className="App">
        <Router>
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
