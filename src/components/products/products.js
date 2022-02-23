import React, { useEffect, useState } from 'react';
import PRODUCTS from '../../App/PRODUCTS.json'
import ProductItems from '../productItems/productItems';
import ReactSlick from '../slideshow/slideshow';
import MySpinner from '../spinner/spinner';
import './products.css';


const Products = () => {
    const [data, setData] = useState([]);

    const mystyle = {
        border: '#aaa solid 7px',
        borderTop: 'purple solid 7px',
        borderBottom: 'purple solid 7px',
        width: '70px',
        height: '70px',
        marginTop: '50%',
        marginLeft: 'auto'
    }

    const loaderholderStyle = {
        backgroundColor: '#bbb',
        padding: '0',
        margin: '10px',
        width: '200px',
        height: '350px',
        flexDirection: 'column',
    }



    useEffect(() => {
        setInterval(() => {
            setData(PRODUCTS);
        }, 1000);
    }, [])

    return (
        <div>
            <ReactSlick item={data} />

            <ul className="products">
                {data.length === 0 && (
                    <div className="placeholder">
                        {[1, 2, 3, 4, 5, 6, 7].map(() => (
                            <div>
                                <MySpinner loaderholderClass="lhc" loaderholderStyle={loaderholderStyle} loaderStyle={mystyle} />
                            </div>
                        ))}
                    </div>
                )}
                {data.map((item) => (
                    <ProductItems item={item} />
                ))}
            </ul>
        </div>
    )
}

export default Products