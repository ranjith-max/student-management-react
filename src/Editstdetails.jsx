import React, { useEffect } from 'react'
import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import axios from 'axios'
import "./Editstudent.css"


function Editstdetails() {

    let {id} = useParams();
    let navigate = useNavigate();
    let [form,setform] = useState({
        name:"",
        gender:"",
        age:"",
        dob:"",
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
    };

    useEffect(()=>{
        let fetchdata = async()=>{
            try{
                let res = await axios.get(`http://localhost:5000/students/${id}`)
                setform(res.data)
            }
            catch(error){
                console.log(error);
                
            }
        }
        fetchdata();
    },[id])

    let handlesubmit = async(e)=>{
        e.preventDefault();
        try{
            await axios.put(`http://localhost:5000/students/${id}`,form);
            alert("Details are Updated")
           navigate("/admin-dashboard");
        }
        catch(error){
            console.log(error);
            
        }
    }

  return (
    <div className='edit-container' >
        <div>
            <h1>Edit The Student Details</h1>
        </div>
        <form className='edit-form' action="" onSubmit={handlesubmit}>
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

           <button className='edit-btn' type='submit' >Submit</button>

        </form>
    </div>
  )
}

export default Editstdetails