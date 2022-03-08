import React, { useEffect, useRef } from 'react';
import { Image } from '../../../components';
import { PROJECT_URL } from '../../../config/general';


const CapsulLipGlossItems = ({item}) => {
    const capsulLipGlossItemsRef = useRef(null)

    useEffect(() => {
        capsulLipGlossItemsRef.current.classList.add('visible')
    }, [])

    return (
        <li key={item.id} className="capsulLipGlossItems" ref={capsulLipGlossItemsRef}>
            <Image myid="capsulLipGlossImage" imageSrc={`${PROJECT_URL}/images/beautyandhealth/${item.image}`} />
        </li>
    );
}

export default CapsulLipGlossItems;