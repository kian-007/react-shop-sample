import React from 'react';

const MySpinner = ({loaderStyle, loaderholderStyle, loaderholderClass}) => {
    return(
        <div style={{...loaderholderStyle}} className={`loader-holder ${loaderholderClass}`}>
            <div style={{...loaderStyle}} className="loader"></div>
        </div>
    )
}

export default MySpinner;