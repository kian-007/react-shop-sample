import React from 'react';
import CATEGORIES from './CATEGORYS.json'
import { Link } from 'react-router-dom';


const SubOffcanvas = () => {
    const categories = CATEGORIES;

    return (
        <ul className="subSideNav">
            {
                categories.map(category => (
                    <li>
                        <Link to="#">{category.title}</Link>
                        <ul className="subCategory">
                            {category.section.map((sec) => (
                                <li><Link to={`shop/${category.title}/${sec}`}>{sec}</Link></li>
                            ))}
                        </ul>
                    </li>
                ))
            }
        </ul>
    );
}

export default SubOffcanvas;

