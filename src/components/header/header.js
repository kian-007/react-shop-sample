import React from 'react';
import Navbar from '../navbar/navbar';
import './header.css';
import { useLocation } from 'react-router-dom';

const Header = () => {
    // let location = useLocation();
    // console.log("location", location);
    let {pathname} = useLocation();     /* faqat pathname ro migirim na chizay bishtar */
    let title = "";
    switch(pathname) {
        case '/': 
            title = 'Home'
            break;
        case '/shop': 
            title = 'Shop'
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
            <Navbar />
            <h3>{title} '^_^'</h3>
        </div>
    )
}

export default Header