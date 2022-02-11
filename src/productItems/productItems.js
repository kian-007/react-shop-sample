import React, {useContext} from 'react';
import { ThemeContext } from '../App/contexts/themeContext';
import Button from '../buttons/button';
import Image from '../images/image.js';

const ProductItems = ({ item }) => {

    const themeValues = useContext(ThemeContext)
    
    return (
        <li>
            <h4>{item.name}</h4>
            <Image imageSrc={item.image} />
            <span>{item.price}</span>
            <Button style={{background: themeValues.theme.color}} >
                Add to Cart
            </Button>
        </li>
    )
}

export default ProductItems