import React from 'react';
import CATEGORIES from './CATEGORYS.json'
import { Link } from 'react-router-dom';


const SubOffcanvas = () => {
    const categories = CATEGORIES;

    return (
        <ul className="subSideNav">
            {
                categories.map((category, index) => (
                    <li key={index}>
                        <Link to="#">{category.title}</Link>
                        <ul className="subCategory">
                            {category.section.map((sec, index2) => (
                                <li key={index2}><Link to={`shop/${category.title}/${sec}`}>{sec}</Link></li>
                            ))}
                        </ul>
                    </li>
                ))
            }
        </ul>
    );
}

export default SubOffcanvas;

