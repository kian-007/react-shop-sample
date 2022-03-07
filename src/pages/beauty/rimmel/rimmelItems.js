import React, { useEffect, useRef } from 'react';
import { Image } from '../../../components';
import { PROJECT_URL } from '../../../config/general';


const RimmelItems = ({item}) => {
    const rimmelItemsRef = useRef(null)

    useEffect(() => {
        rimmelItemsRef.current.classList.add('visible')
    }, [])

    return (
        <li key={item.id} className="rimmelItems" ref={rimmelItemsRef}>
            <Image myid="rimmelImage" imageSrc={`${PROJECT_URL}/images/beautyandhealth/${item.image}`} />
        </li>
    );
}

export default RimmelItems;