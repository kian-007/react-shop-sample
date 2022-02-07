import React from 'react';
import './navbar.css';
import {Link} from 'react-router-dom';

const Navbar = ()=>(
    <ul className="navbar">
        <li>
            <Link to="/Shop">
                <button>Shop</button>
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

export default Navbar