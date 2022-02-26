import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import './offcanvas.css';
import $ from 'jquery';


const Offcanvas = () => {

    useEffect(() => {
        var slct = $('#menuButton')
        slct.on({
            'blur': function () {
                $('#mySidenav').css('width', '0')
                $('#main').css('margin-left', '0')
                document.getElementById("menuButton").style.transform = "rotate(0deg)";
                // document.body.style.backgroundColor = "white";
                document.getElementById("mySidenav").classList.remove('open')
            },
            'click': function () {
                $('#mySidenav').toggleClass('open')
                if ($('#mySidenav').hasClass('open')) {
                    document.getElementById("mySidenav").style.width = "250px";
                    document.getElementById("main").style.marginLeft = "250px";
                    document.getElementById("menuButton").style.transform = "rotate(90deg)";
                } else {
                    document.getElementById("mySidenav").style.width = "0";
                    document.getElementById("main").style.marginLeft = "0";
                    document.getElementById("menuButton").style.transform = "rotate(0deg)";
                }
            }
        })
    }, [])

    /* Set the width of the side navigation to 250px and the left margin of the page content to 250px */
    // function openNav() {
    //     document.getElementById("mySidenav").style.width = "250px";
    //     document.getElementById("main").style.marginLeft = "250px";
    //     document.getElementById("menuButton").style.transform = "rotate(90deg)";
    //     // document.body.style.backgroundColor = "rgba(0,0,0,0.4)";
    // }
    /* Set the width of the side navigation to 0 and the left margin of the page content to 0 */
    // function closeNav() {

    //     document.getElementById("mySidenav").style.width = "0";
    //     document.getElementById("main").style.marginLeft = "0";
    //     document.getElementById("menuButton").style.transform = "rotate(0deg)";
    //     // document.body.style.backgroundColor = "white";
    //     console.log("close")
    // }


    return (
        <div className="offcanvas">
            <div id="mySidenav" className="sidenav">
                {/* <Link to="#" className="closebtn" onClick={closeNav}>&times;</Link> */}
                <Link to="/shop">Shop</Link>
                <Link to="/blog">Blog</Link>
                <Link to="about">About</Link>
                <Link to="contact">Contact</Link>
            </div>

            <div className="offcanvasButtonDiv">
                {/* <!-- Use any element to open the sidenav --> */}
                <button id="menuButton"  >
                    <img src="../../offcanvas.png" alt="offcanvas" />
                </button>
            </div>

            {/* <!-- Add all page content inside this div if you want the side nav to push page content to the right (not used if you only want the sidenav to sit on top of the page --> */}
            <div id="main">

            </div>
        </div>
    )
}

export default Offcanvas;