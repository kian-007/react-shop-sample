import React from 'react';
import Header from '../header/header';
import Footer from '../footer/footer';
import CartContextProvider from '../../contexts/cartContext';

const Layout = ({children})=>(
    <CartContextProvider>
        <div>
            <Header />
            {children}
            <Footer />
        </div>
    </CartContextProvider>
)

export default Layout;