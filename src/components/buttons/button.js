import React from 'react';
import './button.css'
import Button from '@mui/material/Button';

const ButtonComponent = ({children, handleClick =()=>{}, cl, stylex, ...props })=> (
    // <button onClick={handleClick}  className={`Button ${cl}`} {...props} >{children}</button>
    <Button sx={{fontSize: '10pt', ...stylex }} onClick={handleClick} className={`Button ${cl}`} {...props} variant="contained">{children}</Button>
)
export default ButtonComponent;