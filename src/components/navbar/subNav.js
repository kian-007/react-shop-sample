import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import CATEGORYS from './CATEGORYS.json';
import $ from 'jquery';

const SubNav = () => {
    const categories = CATEGORYS;

    useEffect(() => {
        $('#fantasyBtn').on({
            'click': () => {
                $('#fantasy').fadeToggle(150)
                $('#fantasy').css({'display': "flex", 'justify-content': "space-around"})
                $('.subNavHolder').css('visibility', 'visible')
            },
            'blur': () => {
                $('#fantasy').fadeOut(10)
            }
        })
        $('#skinBtn').on({
            'click': () => {
                $('#skin').fadeToggle(150)
                $('#skin').css({'display': "flex", 'justify-content': "space-around"})
            },
            'blur': () => {
                $('#skin').fadeOut(10)
            }
        })
        $('#beautyBtn').on({
            'click': () => {
                $('#beauty').fadeToggle(150)
                $('#beauty').css({'display': "flex", 'justify-content': "space-around"})
            },
            'blur': () => {
                $('#beauty').fadeOut(10)
            }
        })
        $('#hairBtn').on({
            'click': () => {
                $('#hair').fadeToggle(150)
                $('#hair').css({'display': "flex", 'justify-content': "space-around"})
            },
            'blur': () => {
                $('#hair').fadeOut(10)
            }
        })
    }, [])

    return (
        <div className="subNavHolder">
            {categories.map(category => (
                <ul className="subNav mySubNav" id={category.title}>
                    {category.section.map((section) => <li><Link to={section}>{section}</Link></li>)}
                </ul>
            ))}
        </div>
    );
}

export default SubNav;