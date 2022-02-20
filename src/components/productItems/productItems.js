import React, {useContext, useEffect, useRef} from 'react';
import {Link} from 'react-router-dom';
import { PROJECT_URL } from '../../config/general';
import { CartContext } from '../../contexts/cartContext';
import { ThemeContext } from '../../contexts/themeContext';
import Button from '../buttons/button';
import Image from '../images/image.js';
import './productsItems.css';

const ProductItems = ({ item }) => {

    const productItemsRef = useRef(null);
    const addCart_imgSrc = "../../add_circle3.png";
    const removeCart_imgSrc = "../../cart_remove.png";
    const themeValues = useContext(ThemeContext)
    const {carts, dispatchCart} = useContext(CartContext)

    console.log("PROJECT_URL", PROJECT_URL)

    const added = carts.includes(item.id)
    
    const handleAdd = () =>{
        if(added){
            dispatchCart({
                type: 'REMOVE_FROM_CART',
                id: item.id,
            })
        }else{
            dispatchCart({
                type: "ADD_TO_CART",
                id: item.id,
            })
        }
    }

    useEffect(() => {
        productItemsRef.current.classList.add('visible')
    }, [])

    return (
        <li className="productItems" ref={productItemsRef}>
            <Link to={`/product/${item.id}`}>
                <h4>{item.name}</h4>
            </Link>
            <Image imageSrc={`${PROJECT_URL}/images/${item.image}`} />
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