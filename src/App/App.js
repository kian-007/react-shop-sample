import React from 'react';
import './App.css';
import { Home, About, Contact, Blog, SingleProduct, Layout, Mirror, Beauty1, ShowSection } from '../components';
import ThemeContextProvider from '../contexts/themeContext';
import {
  BrowserRouter as Router,
  Routes,
  Route,
} from 'react-router-dom';
import CATEGORY from '../components/navbar/CATEGORYS.json'





function App() {
  const categories = CATEGORY



  return (
    <ThemeContextProvider>
      <div className="App">
        <Router>
          <Layout>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="*" element={<Home />} />
              <Route path="/product/:id" element={<SingleProduct />} />
              {categories.map((category) => (
                category.section.map((sec) => (
                  <Route path={`/${category.title}/:section`} element={<ShowSection />} />
                ))
              ))}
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
