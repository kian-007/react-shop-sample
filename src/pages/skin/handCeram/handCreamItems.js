import React, { useEffect, useRef } from 'react';
import { Image } from '../../../components';
import { PROJECT_URL } from '../../../config/general';


const HandCreamItems = ({item}) => {
    const handCreamItemsRef = useRef(null)

    useEffect(() => {
        handCreamItemsRef.current.classList.add('visible')
    }, [])

    return (
        <li key={item.id} className="handCreamItems" ref={handCreamItemsRef}>
            <Image myid="handCreamImage" imageSrc={`${PROJECT_URL}/images/skin/${item.image}`} />
        </li>
    );
}

export default HandCreamItems;