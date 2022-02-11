import React from 'react';
import './button.css'

const Button = ({children, handleClick =()=>{}, ...props })=> (
    <button onClick={handleClick} className="mybutton" {...props}>{children}</button>
)
export default Button