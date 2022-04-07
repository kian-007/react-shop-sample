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
            title = 'KikiCutest \\ Home'
            break;
        case '/home':
            title = 'KikiCutest \\ Home'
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

    window.onscroll = function () { scrollFunction() };

    function scrollFunction() {
        if (document.body.scrollTop > 70 || document.documentElement.scrollTop > 70) {
            document.getElementById("nav").style.position = "fixed";
            document.getElementById("nav").style.padding = "0px 600px";
            document.getElementById("nav").style.paddingTop = "15px";
            document.getElementById("nav").style.margin = "-9px";
            // document.getElementById("nav").style.width = "100%";
            document.getElementById("navbarcontent").style.justifyContent = "flex-end";
            document.getElementById("nav").style.zIndex = "1";
        } 
        else{
            document.getElementById("nav").style.position = "relative";
            document.getElementById("nav").style.padding = "0px 0px";
            document.getElementById("nav").style.margin = "30px";
            document.getElementById("nav").style.width = "auto";
            document.getElementById("navbarcontent").style.justifyContent = "flex-start";
        }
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