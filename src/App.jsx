import React from 'react'
import Adminlogin from './Adminlogin'
import {  BrowserRouter as Router,Routes,Route } from 'react-router-dom'
import AdminDashboard from './AdminDashboard'
import StudentForm from './StudentForm'
import Login from './Login'
import Stafflogin from './Stafflogin'
import Editstdetails from './Editstdetails'
import ViewStudent from './ViewStudent'
import ErrorPage from './ErrorPage'

function App() {
  return (
   <>
  <Router>
    <Routes>
      <Route path ="/" element = {<Login/>} />
      <Route path = '/adminlogin' element ={<Adminlogin/>}/>
      <Route path = '/stafflogin'  element = {<Stafflogin/>}/>
      <Route path ="/admin-dashboard" element ={<AdminDashboard/>}/>
      <Route path = "/addstudent"  element = {<StudentForm/>}/>
      <Route path = '/editstudent/:id' element = {<Editstdetails/>}/>
      <Route path = "/viewstudent/:id" element = {<ViewStudent/>}/>
      <Route path = "*" element ={<ErrorPage/>}/>
    </Routes>
  </Router>
   </>
  )
}

export default App