import React, { useState } from 'react'
import "./Studentform.css"
import axios from 'axios'

function StudentForm() {
  let [form,setform] = useState({
    name:"",
    gender:"",
    age:"",
    dob :"",
    contactnumber:"",
    email:"",
    address:"",
    parentname:"",
    parentnumber:"",

  });

  let handlechange = (e)=>{
    setform({
      ...form,[e.target.name]:e.target.value
    })
  }
  let handlesubmit = async(e) =>{
    e.preventDefault();
    try{
       await axios.post("http://localhost:5000/students",form)
      alert("Details Added Successfully")
      setform({
    name:"",
    gender:"",
    age:"",
    dob :"",
    contactnumber:"",
    email:"",
    address:"",
    parentname:"",
    parentnumber:"",
      })
    }
    catch(error){
      alert("Detailes Can't be Added")
      console.log(error);
      
    }
  }
  return (
    <div>
        <div>
            <h1>Enter The Student Details</h1>
        </div>
        <form action="" onSubmit={handlesubmit} >
           <label htmlFor="">Student Information : </label>
           <input type="text" name = "name"placeholder='Enter The Name' value={form.name} onChange={handlechange} />
           <input type="text" name='gender' placeholder='Enter The Gender ' value={form.gender} onChange={handlechange}/>
           <input type=""  name='age' placeholder='Enter The Age' value={form.age} onChange={handlechange} />
           <input type="text" name='dob'  placeholder='Enter The Date Of Birth' value={form.dob} onChange={handlechange} />
           <label htmlFor="">Contact Details : </label>
           <input type="text" name='contactnumber' placeholder='Enter Contact Number' value={form.contactnumber} onChange={handlechange} />
           <input type="text" name='email' placeholder='Enter The Email' value={form.email} onChange={handlechange} />
           <input type="text" name='address' placeholder='Enter The Address' value={form.address} onChange={handlechange}/>
           <label htmlFor="">Parents / Guardian Details</label>
           <input type="text" placeholder='Parent Name' name='parentname' value={form.parentname} onChange={handlechange} />
           <input type="text" placeholder='Parent Contact Number' name='parentnumber' value={form.parentnumber} onChange={handlechange} />

           <button type='submit' >Submit Details</button>

        </form>
    </div>
  )
}

export default StudentForm