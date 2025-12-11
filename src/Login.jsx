import React from 'react'
import Adminlogin from './Adminlogin'
import Stafflogin from './Stafflogin'
import { Link } from 'react-router-dom'
import "./Login.css"

function Login() {
   return (
    <div className="login-container">
      <div className="login-box">

        <h2><Link className="login-link" to="/adminlogin">Admin Login</Link></h2>

        <h2><Link className="login-link" to="/stafflogin">Staff Login</Link></h2>

      </div>
    </div>
  )
}

export default Login