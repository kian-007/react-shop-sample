import React, { useEffect } from 'react';
import './App.css';
import { Home, About, Contact, Blog, SingleProduct, Layout, Mirror, Beauty1, ShowSection } from '../components';
import ThemeContextProvider from '../contexts/themeContext';
import {
  BrowserRouter as Router,
  Routes,
  Route,
} from 'react-router-dom';
import CATEGORY from '../components/navbar/CATEGORYS.json'
import $ from 'jquery';



function App() {
  const categories = CATEGORY

  useEffect(() => {
    $(".container").not('.offcanvas, #menuButton').on('click', function () {
      $('#mySidenav').css('width', '0')
      $('#main').css('margin-left', '0')
      document.getElementById("menuButton").style.transform = "rotate(0deg)";
      document.getElementById("mySidenav").classList.remove('open')
      // $(this).css('background-color', "black")
    })
  }, [])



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
                  <Route path={`shop/${category.title}/:section`} element={<ShowSection />} />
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
