import React from 'react';
import Button from '../buttons/button';
import PRODUCTS from '../App/PRODUCTS.json'

const Products = () => (
    <ul className="products">
        {PRODUCTS.map((item) => (
            <li>
                <h4>{item.name}</h4>
                <img src={item.image} />
                <span>{item.price}</span>
                <Button>
                    Add to cart
                </Button>
            </li>
        ))}
    </ul>
)

export default Products