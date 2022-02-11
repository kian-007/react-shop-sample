import React, { useContext } from 'react';
import { ThemeContext } from '../App/contexts/themeContext';
import './footer.css';

const Footer = () => {

    const themeValues = useContext(ThemeContext)
    console.log('themeVlues', themeValues)
    return (
        <div className="footer">
            <span>Developed By Kian</span>
            <div>
                <button onClick={()=> themeValues.setActiveTheme('green')} className="green">
                    Green
                </button>
                <button onClick={()=> themeValues.setActiveTheme('blue')} className="blue">
                    Blue
                </button>
            </div>
        </div>
    )
}

export default Footer