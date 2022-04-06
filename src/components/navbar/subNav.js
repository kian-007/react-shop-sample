import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import CATEGORIES from './CATEGORYS.json';
import $ from 'jquery';
import { MdOutlineClose } from "react-icons/md";


const SubNav = () => {
    const categories = CATEGORIES;

    useEffect(() => {
        $('#shopbtn, #shoplist, .mySubNav').on({
            'mouseover': () => {
                $('#shoplist').css('display', "flex")
                $('#shoplist').css('flex-direction', "row")
            },
            'mouseout': () => {
                $('#shoplist').css('display', "none")
            }
        })

        // $('#fantasyBtn').on({
        //     'click': () => {
        //         $('#fantasy').fadeToggle(250)
        //         $('#fantasy').css({ 'display': "flex", 'justify-content': "space-around" })
        //         $('.subNavHolder').css('visibility', 'visible')
        //     },
        //     'blur': () => {
        //         $('#fantasy').fadeOut(200)
        //     }
        // })
        // $('#skinBtn').on({
        //     'click': () => {
        //         $('#skin').fadeToggle(250)
        //         $('#skin').css({ 'display': "flex", 'justify-content': "space-around" })
        //         $('.subNavHolder').css('visibility', 'visible')
        //     },
        //     'blur': () => {
        //         $('#skin').fadeOut(200)
        //     }
        // })
        // $('#beautyBtn').on({
        //     'click': () => {
        //         $('#beauty').fadeToggle(250)
        //         $('#beauty').css({ 'display': "flex", 'justify-content': "space-around" })
        //         $('.subNavHolder').css('visibility', 'visible')
        //     },
        //     'blur': () => {
        //         setTimeout(() => {
        //             $('#beauty').fadeOut(200)
        //         }, 200)
        //     }
        // })
        // $('#hairBtn').on({
        //     'click': () => {
        //         $('#hair').fadeToggle(250)
        //         $('#hair').css({ 'display': "flex", 'justify-content': "space-around" })
        //         $('.subNavHolder').css('visibility', 'visible')
        //     },
        //     'blur': () => {
        //         $('#hair').fadeOut(200)
        //     }
        // })

    }, [])

    return (
        <></>
    );
}

export default SubNav;