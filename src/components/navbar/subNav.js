import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import CATEGORYS from './CATEGORYS.json';
import $ from 'jquery';
import { MdOutlineClose } from "react-icons/md";


const SubNav = () => {
    const categories = CATEGORYS;

    useEffect(() => {
        $('#fantasyBtn').on({
            'click': () => {
                $('#fantasy').fadeToggle(250)
                $('#fantasy').css({ 'display': "flex", 'justify-content': "space-around" })
                $('.subNavHolder').css('visibility', 'visible')
            },
            'blur': () => {
                $('#fantasy').fadeOut(200)
            }
        })
        $('#skinBtn').on({
            'click': () => {
                $('#skin').fadeToggle(250)
                $('#skin').css({ 'display': "flex", 'justify-content': "space-around" })
                $('.subNavHolder').css('visibility', 'visible')
            },
            'blur': () => {
                $('#skin').fadeOut(200)
            }
        })
        $('#beautyBtn').on({
            'click': () => {
                $('#beauty').fadeToggle(250)
                $('#beauty').css({ 'display': "flex", 'justify-content': "space-around" })
                $('.subNavHolder').css('visibility', 'visible')
            },
            'blur': () => {
                setTimeout(() => {
                    $('#beauty').fadeOut(200)
                }, 200)
            }
        })
        $('#hairBtn').on({
            'click': () => {
                $('#hair').fadeToggle(250)
                $('#hair').css({ 'display': "flex", 'justify-content': "space-around" })
                $('.subNavHolder').css('visibility', 'visible')
            },
            'blur': () => {
                $('#hair').fadeOut(200)
            }
        })

        // $('.close').on(
        //     'click', () => { $('#hair').fadeOut(250) }
        // )

    }, [])

    return (
        <div className="subNavHolder">
            {/* {categories.map(category => (
                <ul className="subNav mySubNav" id={category.title}>
                    {category.section.map((sec) => (
                        <li><Link to={`/${category.title}/${sec}`} >{sec}</Link></li>
                    ))}
                </ul>
            ))} */}


            {categories.map(category => (
                <ul className="subNav mySubNav" id={category.title}>
                    {category.section.map((sec) => (
                        <li><Link to={`/${category.title}/${sec}`} >{sec}</Link></li>
                    ))}
                </ul>
            ))}
        </div>
    );
}

export default SubNav;