import React from 'react';
import './button.css'

const Button = ({children, handleClick =()=>{}, cl, ...props })=> (
    <button onClick={handleClick} className={`mybutton ${cl}`} {...props} >{children}</button>
)
export default Button