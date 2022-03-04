import React from 'react';
import ITEMS from '../ITEMS.json';

const Beauty1 = ({ category, section }) => {
    const items = ITEMS

    return (
        <div>
            <ul>
                <li>1</li>
                <li>2</li>
                <li>3</li>
                <li>4</li>
                <li>5</li>
            </ul>
            hellow {category} {section}
        </div>
    );
}

export default Beauty1;