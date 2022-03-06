import React, { useEffect, useRef } from 'react';
import { Image } from '../../../components';
import { PROJECT_URL } from '../../../config/general';


const BagItems = ({item}) => {
    const bagItemsRef = useRef(null)

    useEffect(() => {
        bagItemsRef.current.classList.add('visible')
    }, [])

    return (
        <li key={item.id} className="bagItems" ref={bagItemsRef}>
            <Image myid="bagImage" imageSrc={`${PROJECT_URL}/images/compressed/${item.image}`} />
        </li>
    );
}

export default BagItems;