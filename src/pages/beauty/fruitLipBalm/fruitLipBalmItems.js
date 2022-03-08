import React, { useEffect, useRef } from 'react';
import { Image } from '../../../components';
import { PROJECT_URL } from '../../../config/general';


const FruitLipBalmItems = ({item}) => {
    const fruitLipBalmItemsRef = useRef(null)

    useEffect(() => {
        fruitLipBalmItemsRef.current.classList.add('visible')
    }, [])

    return (
        <li key={item.id} className="fruitLipBalmItems" ref={fruitLipBalmItemsRef}>
            <Image myid="fruitLipBalmImage" imageSrc={`${PROJECT_URL}/images/beautyandhealth/${item.image}`} />
        </li>
    );
}

export default FruitLipBalmItems;