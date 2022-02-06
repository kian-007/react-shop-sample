import React from 'react';
import './App.css';
import Header from '../header/header';
import Footer from '../footer/footer';
import Products from '../products/products';

function App() {
  // console.log("PRODUCTS", PRODUCTS);
  return (
    <div className="App">
      <Header />


        <Products />


      <Footer />
    </div>
  );
}

export default App;
