import React from 'react';
import './App.css';
import Header from '../header/header';
import Footer from '../footer/footer';
import Products from '../products/products';
import PRODUCTS from './PRODUCTS.json' 

function App() {
  // console.log("PRODUCTS", PRODUCTS);
  return (
    <div className="App">
      <Header />
        <Products data={PRODUCTS} />
      <Footer />
    </div>
  );
}

export default App;
