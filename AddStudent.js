
import React,{useState} from "react";
import axios from "axios";

function AddStudent(){
 const [name,setName]=useState("");
 const [course,setCourse]=useState("");

 const addStudent=async()=>{
  const token=localStorage.getItem("token");
  await axios.post("http://localhost:5000/students",
  {name,course},
  {headers:{Authorization:"Bearer "+token}});
  alert("Student added");
 };

 return(
  <div>
   <h3>Add Student</h3>
   <input placeholder="Name" onChange={e=>setName(e.target.value)}/>
   <input placeholder="Course" onChange={e=>setCourse(e.target.value)}/>
   <button onClick={addStudent}>Add</button>
  </div>
 );
}

export default AddStudent;
