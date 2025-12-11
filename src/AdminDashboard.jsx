 import React from 'react'
import StudentForm from './StudentForm'
import { Link } from 'react-router-dom'
import StudentCards from './StudentCards'
import "./Admindashboard.css"



function AdminDashboard() {
  return (
    <div className="admin-dashboard">
      <div>
        <h1>AdminDashboard</h1>
      </div>
      <StudentCards />
       
      <Link to="/addstudent" className='add-student-btn'>Add Student</Link>
      
    </div>
  );
}

export default AdminDashboard