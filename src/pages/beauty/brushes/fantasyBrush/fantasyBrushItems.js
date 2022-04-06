import React, { useEffect, useRef } from 'react';
import { Image } from '../../../../components';
import { PROJECT_URL } from '../../../../config/general';


const FantasyBrushItems = ({item}) => {
    const fantasyBrushItemsRef = useRef(null)

    useEffect(() => {
        fantasyBrushItemsRef.current.classList.add('visible')
    }, [])

    return (
        <li key={item.id} className="fantasyBrushItems" ref={fantasyBrushItemsRef}>
            <Image myid="fantasyBrushImage" imageSrc={`${PROJECT_URL}/images/beautyandhealth/${item.image}`} />
        </li>
    );
}

export default FantasyBrushItems;