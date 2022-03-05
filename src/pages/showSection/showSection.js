import React from 'react';
import { useParams } from 'react-router-dom';
import ITEMS from '../ITEMS.json';
import { Mirror, HandCream, Error404 } from '../../components'


const ShowSection = () => {
    const { section } = useParams()

    return (
        <div>
            {/* <Error404 /> */}
            {section === "mirror" ? (
                <Mirror />
            ) : ""}

            {section === "handcream" ? (
                <HandCream />
            ) : ""}
        </div>
    );
}

export default ShowSection;