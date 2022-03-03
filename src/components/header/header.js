import React,{useContext} from 'react';
import Navbar from '../navbar/navbar';
import './header.css';
import { useLocation } from 'react-router-dom';
import { CartContext } from '../../contexts/cartContext';
import Offcanvas from '../navbar/offcanvas';
import { MdShoppingCart } from "react-icons/md";


const Header = () => {
    // let location = useLocation();
    // console.log("location", location);
    let {pathname} = useLocation();     /* faqat pathname ro migirim na chizay bishtar */
    const {carts} = useContext(CartContext)
    console.log("carts", carts)

    let title = "";
    switch(pathname) {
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
            title = 'Home'
            break;
    }

    return (
        <div className="header">
            <Navbar />
            <Offcanvas />
            <div className="cart">
                <h4>{carts.length}</h4>
                <MdShoppingCart className="MdShoppingCart" size="25px" style={{margin: '-3px 0'}}/>
                {/* <img src="../../cart_icon.png" alt="cart_icon"/> */}
            </div>
            <h3>{title} '^_^'</h3>
        </div>
    )
}

export default Header