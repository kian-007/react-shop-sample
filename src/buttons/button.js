import React from 'react';
import './button.css'

const Button = ({children, handleClick =()=>{} })=> (
    <button onClick={handleClick} className="mybutton">{children}</button>
)
export default Button