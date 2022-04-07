import React, { useContext } from 'react';
import Navbar from '../navbar/navbar';
import './header.css';
import { useLocation } from 'react-router-dom';
import { CartContext } from '../../contexts/cartContext';
import Offcanvas from '../navbar/offcanvas';



const Header = () => {
    // let location = useLocation();
    // console.log("location", location);
    let { pathname } = useLocation();     /* faqat pathname ro migirim na chizay bishtar */
    const { carts } = useContext(CartContext)
    console.log("carts", carts)

    let title = "";
    switch (pathname) {
        case '/':
            title = 'Home'
            break;
        case '/home':
            title = 'Home'
            break;
        case '/blog':
            title = 'Blog'
            break;
        case '/about':
            title = 'About'
            break;
        case '/contact':
            title = 'Contact'
            break;
        default:
            title = 'Shop'
            break;
    }

    return (
        <div className="header">
            <Navbar carts={carts} />
            <Offcanvas carts={carts} />
            <h3>{title} '^_^'</h3>
        </div>
    )
}

export default Header