import React from 'react';
import './App.css';
import Header from '../header/header';
import PRODUCTS from '../PRODUCTS.json'
import Footer from '../footer/footer';
import Button from '../buttons/button';

function App() {
  // console.log("PRODUCTS", PRODUCTS);
  return (
    <div className="App">
      <Header />
      <div className="content">

        <ul className="products">
          {PRODUCTS.map((item)=>(
            <li>
              <h4>{item.name}</h4>
              <img src={item.image} />
              <span>{item.price}</span>
              <Button />
            </li>
          ))}
        </ul>

      </div>
      <Footer />
    </div>
  );
}

export default App;
