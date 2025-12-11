import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';
import "./Admindashboard.css"

function Stafflogin() {
    let [email, setemail] = useState("");
    let [pass, setpass] = useState("");
    let navigate = useNavigate();

    let loginval = (e) => {
        e.preventDefault();
        if (email == "abcd@gmail.com" && pass == "abcd") {
            alert("login Successs")
            setemail("")
            setpass("");
            navigate('/admin-dashboard')

        }
        else {
            alert("Login Unsuccessfull")
        }
    }
    return (
        <div>
            <div >
                <h2>Enter the Details</h2>
            </div>
            <form action="" onSubmit={loginval} >
                <label htmlFor="">Enter The Email</label>
                <input type="text" value={email} onChange={(e) => setemail(e.target.value)} placeholder='Enter the email' />
                <label htmlFor="">Enter The Password</label>
                <input type="text" placeholder='Enter the password' value={pass} onChange={(e) => setpass(e.target.value)} />
                <button type='submit'>Login</button>
            </form>
        </div>
    )
}

export default Stafflogin