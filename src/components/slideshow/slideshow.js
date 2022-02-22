import React from "react";
import Slider from "react-slick";
import { PROJECT_URL } from "../../config/general";
import Image from "../images/image";
import './slideshow.css';



const ReactSlick = ({ item }) => {

    const settings = {
        dots: true,
        infinite: true,
        speed: 500,
        slidesToShow: 1,
        slidesToScroll: 1
    };


    return (
        <div className="slideshow">
            {/* <h2> Single Item</h2> */}
            <Slider {...settings}>
                {/* {item.map((item) =>
                    <div>
                        <Image imageSrc={`${PROJECT_URL}/images/${item.image}`} />
                    </div>
                )} */}

                <div>
                    <img src={`${PROJECT_URL}/images/bags2.jpg`} />
                </div>
                <div>
                    <img src={`${PROJECT_URL}/images/bags2.jpg`} />
                </div>
                <div>
                    <img src={`${PROJECT_URL}/images/bags2.jpg`} />
                </div>


            </Slider>
        </div>
    );
}

export default ReactSlick;