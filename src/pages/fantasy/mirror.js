import React, {useEffect, useRef} from 'react';
import ITEMS from '../ITEMS.json';
import { useParams } from 'react-router-dom';
import './mirror.css';
import { Image } from '../../components';
import { PROJECT_URL } from '../../config/general';

const Mirror = () => {
    const items = ITEMS
    const { section } = useParams()
    const mirrorItemsRef = useRef(null)

    useEffect(() => {
        mirrorItemsRef.current.classList.add('visible')
    }, [])

    return (
        <div>
            {section === "mirror" ? (
                <ul className="mirrors">
                    {items.map(category => (
                        category.Fantasy.mirror.items.map(item => (
                            <li key={item.id} className="mirrorItems" ref={mirrorItemsRef}>
                                <Image myid="mirrorImage" imageSrc={`${PROJECT_URL}/images/fantasy/${item.image}`} />
                            </li>
                        ))
                    ))}
                </ul>
            ) : ""}
        </div>
    );
}

export default Mirror;