import React, { useContext } from 'react';
import { ThemeContext } from '../../contexts/themeContext';
import './footer.css';

const Footer = () => {

    const themeValues = useContext(ThemeContext)
    return (
        <div className="footer">
            <span>Developed By Kian</span>
            <div>
                <button onClick={()=> themeValues.setActiveTheme('white')} className="white">
                    White
                </button>
                <button onClick={()=> themeValues.setActiveTheme('red')} className="red">
                    Red
                </button>
            </div>
        </div>
    )
}

export default Footer