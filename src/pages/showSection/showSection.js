import React from 'react';
import { useParams } from 'react-router-dom';
import {Error404, Mirror, HandCream, FaceBrush, Bag } from '../../components'


const ShowSection = () => {
    const { section } = useParams()

    return (
        <div className="container ShowSection">
            {/* <Error404 /> */}
            {section === "Mirror" ? (
                <Mirror />
            ) : ""}

            {section === "HandCream" ? (
                <HandCream />
            ) : ""}

            {section === "FaceBrush" ? (
                <FaceBrush />
            ) : ""}

            {section === "Bag" ? (
                <Bag />
            ) : ""}
        </div>
    );
}

export default ShowSection;