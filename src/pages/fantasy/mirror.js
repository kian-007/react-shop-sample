import React from 'react';
import ITEMS from '../ITEMS.json';
import './mirror.css';
import {  MirrorItems } from '../../components';

const Mirror = () => {
    const items = ITEMS
    

    return (
        <div className="container">
            <ul className="mirrors">
                {items.map(category => (
                    category.fantasy.mirror.items.map(item => (
                        <MirrorItems item={item} />
                    ))
                ))}
            </ul>
        </div>
    );
}

export default Mirror;