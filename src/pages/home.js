import React from 'react';
import Products from '../products/products';
import PRODUCTS from '../App/PRODUCTS.json'


const Home =()=>(
    <>
        <Products data={PRODUCTS} />
    </>
)
export default Home;