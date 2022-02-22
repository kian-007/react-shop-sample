import React from 'react';
import ProductItems from '../productItems/productItems';
import ReactSlick from '../slideshow/slideshow';
import './products.css';


const Products = ({ data }) => {   //be 2 ravesh mishe props ro ferestad..... 1- {data}  2-props.data
    // console.log(props)
    return (
        <div>
            <ReactSlick item={data} />
            <ul className="products">
                {data.map((item) => (
                    <ProductItems item={item} />
                ))}
            </ul>
        </div>
    )
}

export default Products