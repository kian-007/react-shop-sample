import React from 'react';
import Products from '../../components/products/products';
import PRODUCTS from '../../App/PRODUCTS.json'
import './home.css';


const Home =()=>(
    <div className="home">
        <Products data={PRODUCTS} />
    </div>
)
export default Home;