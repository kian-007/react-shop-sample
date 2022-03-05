import React from 'react';
import { useParams } from 'react-router-dom';
import ITEMS from '../ITEMS.json';
import { Mirror, Error404 } from '../../components'


const ShowSection = () => {


    return (
        <div>
            {/* <Error404 /> */}
            <Mirror />
        </div>
    );
}

export default ShowSection;