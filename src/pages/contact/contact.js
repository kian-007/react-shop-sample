import React from 'react';
import Button from '../../buttons/button';
import './contact.css';



const Contact = () => {

    const handleChangeInputText =(event)=> {
        console.log("event", event.target.value);
    }
    const handleChangeInputEmail =(event)=> {
        console.log("event", event.target.value);
    }
    const handleChangeTextarea =(event)=> {
        console.log("event", event.target.value);
    }
    const handleSubmit =()=> {
        console.log("Submitted")
    }

    return (
        <div className="contact">
            <div className="formControl">
                <input onChange={handleChangeInputText} type="text" placeholder="Subject" />
            </div>
            <div className="formControl">
                <input onChange={handleChangeInputEmail} type="email" placeholder="Email" />
            </div>
            <div className="formControl">
                <textarea onChange={handleChangeTextarea} placeholder="Your Request here">
                </textarea>
            </div>
            <div className="formControl">
                <Button handleClick={handleSubmit}>Submit</Button>
            </div>

        </div>
    )
}

export default Contact;