import React, { useEffect, useRef } from 'react';
import ITEMS from '../ITEMS.json';
import { useParams } from 'react-router-dom';
import './handCream.css';
import { Image } from '../../components';
import { PROJECT_URL } from '../../config/general';

const HandCream = () => {
    const items = ITEMS
    const { section } = useParams()
    const handCreamItemsRef = useRef(null)

    useEffect(() => {
        handCreamItemsRef.current.classList.add('visiblehand')
    }, [])

    return (
        <div>
            <ul className="handCreams">
                {items.map(category => (
                    category.Skin.handcream.items.map(item => (
                        <li key={item.id} className="handCreamItems" ref={handCreamItemsRef}>
                            <Image myid="handCreamImage" imageSrc={`${PROJECT_URL}/images/skin/${item.image}`} />
                        </li>
                    ))
                ))}
            </ul>
        </div>
    );
}

export default HandCream;