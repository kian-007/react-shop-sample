import React, { useEffect, useRef } from 'react';
import { Image } from '../../../components';
import { PROJECT_URL } from '../../../config/general';


const FaceBrushItems = ({item}) => {
    const facebrushItemsRef = useRef(null)

    useEffect(() => {
        facebrushItemsRef.current.classList.add('visible')
    }, [])

    return (
        <li key={item.id} className="facebrushItems" ref={facebrushItemsRef}>
            <Image myid="facebrushImage" imageSrc={`${PROJECT_URL}/images/skin/${item.image}`} />
        </li>
    );
}

export default FaceBrushItems;