import React from 'react';

const MySpinner = ({mystyle, loaderholder}) => {
    return(
        <div style={{...loaderholder}} className="loader-holder">
            <div style={{...mystyle}} className="loader"></div>
        </div>
    )
}

export default MySpinner;