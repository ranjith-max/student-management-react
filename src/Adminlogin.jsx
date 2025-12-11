import React, { use } from 'react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'


function Adminlogin() {

  let [email, setemail] = useState("");
  let [pass, setpass] = useState("");
  let navigate = useNavigate();

  function val_login(e) {
    e.preventDefault();
    if (email == "abcd@gmail.com" && pass == "abcd") {
      alert("Login Successs")
      setemail("");
      setpass("");
      navigate('/admin-dashboard')
    }
    else {
      alert("Login Unsuccessfull");
    }

  }
  return (

    <div>
      <div>
        <h1>Adminlogin</h1>
      </div>
      <form action="" onSubmit={val_login} >
        <label htmlFor="">Enter The Email</label>
        <input type="text" placeholder='Enter the Email' value={email} onChange={(e) => setemail(e.target.value)} />
        <label htmlFor="">Enter The Password</label>
        <input type="text" placeholder='Enter The Password' value={pass} onChange={(e) => setpass(e.target.value)} />
        <button type='submit' >Login</button>
      </form>
    </div>
  )
}

export default Adminlogin