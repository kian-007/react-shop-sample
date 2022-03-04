import React, { useEffect, useRef } from 'react';
import { Image } from '../../components';
import { PROJECT_URL } from '../../config/general';


const MirrorItems = ({item}) => {
    const mirrorItemsRef = useRef(null)

    useEffect(() => {
        mirrorItemsRef.current.classList.add('visible')
    }, [])

    return (
        <li key={item.id} className="mirrorItems" ref={mirrorItemsRef}>
            <Image myid="mirrorImage" imageSrc={`${PROJECT_URL}/images/fantasy/${item.image}`} />
        </li>
    );
}

export default MirrorItems;