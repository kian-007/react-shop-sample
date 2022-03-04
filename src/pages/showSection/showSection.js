import React from 'react';
import { useParams } from 'react-router-dom';
import ITEMS from '../ITEMS.json';
import {Mirror} from '../../components'


const ShowSection = () => {
    

    return (
        <div>
            <Mirror />
        </div>
    );
}

export default ShowSection;