import React from 'react';
import Button from '../buttons/button';
import Image from '../images/image.js';

const ProductItems = ({item}) => (
    <li>
        <h4>{item.name}</h4>
        <Image imageSrc={item.image} />
        <span>{item.price}</span>
        <Button>
            Add to Cart
        </Button>
    </li>
)

export default ProductItems