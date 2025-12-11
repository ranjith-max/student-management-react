import React, { useEffect, useState} from 'react'
import { useNavigate,useParams } from 'react-router-dom';
import axios from 'axios'
import "./Viewstudent.css"

function ViewStudent() {

    let {id} = useParams();
    let navigate = useNavigate();
    let[student,setstudent] = useState({});

    useEffect(()=>{
        let fetchdata = async()=>{
            try{
                let res = await axios.get(`http://localhost:5000/students/${id}`);
                setstudent(res.data)
            }
            catch(error){
                console.log(error);
                alert("Failed To Fetch Student Details")
                
            }
        }
        fetchdata();
    },[id])
   
  return (
     <div className="view-container">
      <h1>Student Details</h1>

      <div className="view-card">
        <h2>Name: {student.name}</h2>
        <p>Gender: {student.gender}</p>
        <p>Age: {student.age}</p>
        <p>Date of Birth: {student.dob}</p>
        <p>Contact: {student.contactnumber}</p>
        <p>Email: {student.email}</p>
        <p>Address: {student.address}</p>
        <p>Parent Name: {student.parentname}</p>
        <p>Parent Number: {student.parentnumber}</p>

        <button onClick={() => navigate("/admin-dashboard")}>Back</button>
      </div>
    </div>
  )
}

export default ViewStudent