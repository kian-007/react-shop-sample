import React, { useEffect } from 'react';
import './navbar.css';
import { Link } from 'react-router-dom';
import SubNav from './subNav'

const Navbar = () => {

    


    return (
        <div className="navbar">
            <ul>
                <li>
                    <Link to="/home">
                        <button>Home</button>
                    </Link>
                </li>
                <li>
                    <Link to="#">
                        <button id="fantasyBtn">Fantasy</button>
                    </Link>
                </li>
                <li>
                    <Link to="#">
                        <button id="skinBtn">Skin</button>
                    </Link>
                </li>
                <li>
                    <Link to="#">
                        <button id="beautyBtn">Beauty</button>
                    </Link>
                </li>
                <li>
                    <Link to="#">
                        <button id="hairBtn">hair</button>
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
            <br/>
            <SubNav />
        </div>
    )
}

export default Navbar