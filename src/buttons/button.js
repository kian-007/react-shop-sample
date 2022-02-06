import React from 'react';
import './button.css'

const Button = (props)=> (
    <button className="mybutton">{props.children}</button>
)
export default Button