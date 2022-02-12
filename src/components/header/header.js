import React from 'react';
import Navbar from '../navbar/navbar';
import './header.css';
import { useLocation } from 'react-router-dom';
// import { MdShoppingCart } from "react-icons/md";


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
            <div className="cart">
                <h4>0</h4>
<<<<<<< HEAD
                {/* <MdShoppingCart  /> */}
                <img src="../../cart_icon.png" />
=======
                Cart{/* <MdShoppingCart  /> */}
>>>>>>> 498015577df33620bc84a99e5cd2ce20904d0ed2
            </div>
            <h3>{title} '^_^'</h3>
        </div>
    )
}

export default Header
