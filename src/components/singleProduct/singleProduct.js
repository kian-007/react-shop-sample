import React, { useRef, useEffect } from 'react';
import './singleProduct.css';
import { useParams } from 'react-router-dom';
import PRODUCTS from '../../App/PRODUCTS.json';
import Image from '../images/image';
import { PROJECT_URL } from '../../config/general';




const SingleProduct = () => {
    const { id } = useParams();
    const params = useParams();
    console.log("params2", params);
    const product = PRODUCTS.find((item) => item.id === id);
    const singleProductRef = useRef(null);

    useEffect(() => {
        singleProductRef.current.classList.add('onLoad');
    }, [])

    return (
        <div className="singleProduct" ref={singleProductRef}>
            <Image myid="singleImg" imageSrc={`${PROJECT_URL}/images/${product.image}`} />
            <div className="info">
                <div>
                    <h3>Name: </h3>
                    <span> {product.name}</span>
                </div>
                <div>
                    <h3>Price: </h3>
                    <span> {product.price}</span>
                </div>
            </div>
        </div>
    )
}

export default SingleProduct;