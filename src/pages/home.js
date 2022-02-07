import React from 'react';
import Header from '../header/header';
import Footer from '../footer/footer';
import Products from '../products/products';
import PRODUCTS from '../App/PRODUCTS.json'


const Home =()=>(
    <>
        <Header />
        <Products data={PRODUCTS} />
        <Footer />
    </>
)
export default Home;