import React from 'react'
import { useState,useEffect } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom';
import "./Studentcards.css"

function StudentCards() {
  let [student,setstudent] = useState([]);
  let navigate = useNavigate();
  let[search,setsearch] = useState("");
  let[currentPage,setCurrentPage] = useState(1);
  let StudentPerPage = 5; 

  useEffect(()=>{
    let fetchdetails = async()=>{
      try{
        let res = await axios.get("http://localhost:5000/students");
        setstudent(res.data);
      }
      catch(error){
        console.log(error);
        
      }
    }
   fetchdetails();
  },[])

  let handledelete = async(id)=>{
    try{
      await axios.delete("http://localhost:5000/students/"+id);
      alert("Student Details Removed Successfully")

      setstudent(student.filter(st=> st.id !==id));

    }
    catch(error){
      console.log(error);
      alert("Student Details Removed Unsuccess")
      
    }
  }

  let handleedit = (id)=>{
    navigate(`/editstudent/${id}`)
  }

  let handlesearch = student.filter((s)=>{
    return s.name.toLowerCase().includes(search.toLowerCase());
  })

  let indexOfLast = currentPage * StudentPerPage;
  let indexOfFirst = indexOfLast - StudentPerPage;
  let CurrentStudents = handlesearch.slice(indexOfFirst,indexOfLast);
  let totalPages = Math.ceil(handlesearch.length / StudentPerPage);
  return (
    <div className='student-wrapper' >
      <div>
        <h1>Student Details</h1>
      </div>
      <div className='filter-box'>
      <input type="text" placeholder='Search By Name' value={search} onChange={(e)=>{setsearch(e.target.value); setCurrentPage(1)}} />
      </div>
      {CurrentStudents.map((s)=>(
        <div key = {s.id} className='student-card' onClick={()=>navigate(`/viewstudent/${s.id}`)} >
          <h1>
           Name : {s.name}
          </h1>
          <p>
           Gender : {s.gender}
          </p>
          <p>Age : {s.age}</p>
          <p>DateOfBirth : {s.dob}</p>
          <p> ContactNumber : {s.contactnumber}</p>
          <p> Email : {s.email}</p>
          <p>Address : {s.address}</p>
          <p>ParentName : {s.parentname}</p>
          <p>ParentNumber : {s.parentnumber}</p>
          <div>
            <button className='edit-btn'  onClick={(e)=>{e.stopPropagation(); handleedit(s.id)}} >Edit</button>
            <button  className='del-btn' onClick={(e)=>{e.stopPropagation();handledelete(s.id)}} >Delete</button>
          </div>
        </div>
      ))}
      <div className='pagnation' >
        <button  disabled={currentPage === 1} onClick={()=>setCurrentPage(currentPage-1)} >Prev</button>
       {[...Array(totalPages).keys()].map((num)=>(
         <button id='num-btn' key={num} className={currentPage === num +1 ? "active":""} onClick={()=>setCurrentPage(num+1)} >
          {num+1}
         </button>
       ))}
       <button className='next-btn' disabled={currentPage === totalPages || totalPages === 0} onClick={()=>setCurrentPage(currentPage+1)} >Next</button>
      </div>
    </div>
  )
}

export default StudentCards