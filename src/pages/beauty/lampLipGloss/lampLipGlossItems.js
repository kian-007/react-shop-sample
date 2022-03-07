import React, { useEffect, useRef } from 'react';
import { Image } from '../../../components';
import { PROJECT_URL } from '../../../config/general';


const LampLipGlossItems = ({item}) => {
    const lampLipGlossItemsRef = useRef(null)

    useEffect(() => {
        lampLipGlossItemsRef.current.classList.add('visible')
    }, [])

    return (
        <li key={item.id} className="lampLipGlossItems" ref={lampLipGlossItemsRef}>
            <Image myid="lampLipGlossImage" imageSrc={`${PROJECT_URL}/images/beautyandhealth/${item.image}`} />
        </li>
    );
}

export default LampLipGlossItems;