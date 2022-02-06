import React from 'react';
import ProductItems from '../productItems/productItems';
import './products.css';

const Products = ({data}) => {   //be 2 ravesh mishe props ro ferestad..... 1- {data}  2-props.data
    // console.log(props)
    return (
        <ul className="products">
            {data.map((item) => (
                <ProductItems item={item} />
            ))}
        </ul>
    )
}

export default Products