import React from 'react';
import './navbar.css';
import { Link } from 'react-router-dom';


const Navbar = () => {



    return (
        <ul className="navbar">
            <li>
                <Link to="/shop">
                    <button>Shop</button>
                </Link>
            </li>
            <li>
                <Link to="/blog">
                    <button>Blog</button>
                </Link>
            </li>
            <li>
                <Link to="/about">
                    <button>About</button>
                </Link>
            </li>
            <li>
                <Link to="/contact">
                    <button>Contact</button>
                </Link>
            </li>
        </ul>
    )
}

export default Navbar