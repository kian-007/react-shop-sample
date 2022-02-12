import React, {useContext, useState} from 'react';
import { ThemeContext } from '../../contexts/themeContext';
import Button from '../buttons/button';
import Image from '../images/image.js';
import './productsItems.css';

const ProductItems = ({ item }) => {

    const addCart_imgSrc = "../../add_circle3.png";
    const removeCart_imgSrc = "../../cart_remove.png";
    const themeValues = useContext(ThemeContext)
    const [added, setAdded] = useState(false)
    
    const handleAdd = () =>{
        setAdded(!added);
    }

    return (
        <li>
            <h4>{item.name}</h4>
            <Image imageSrc={item.image} />
            <span>{item.price}</span>
            <Button handleClick={handleAdd} style={{background: themeValues.theme.color}} >
                {added ? (
                    <>
                        <Image myid="myImg" imageSrc={removeCart_imgSrc} />
                        Remove from Cart
                    </>
                ):(
                    <>
                        <Image myid="myImg" imageSrc={addCart_imgSrc} />
                        Add to Cart
                    </>
                )}
            </Button>
        </li>
    )
}

export default ProductItems