
import React,{useEffect,useState} from "react";
import axios from "axios";

function StudentList(){
 const [students,setStudents]=useState([]);

 const load=async()=>{
  const token=localStorage.getItem("token");
  const res=await axios.get("http://localhost:5000/students",
  {headers:{Authorization:"Bearer "+token}});
  setStudents(res.data);
 };

 useEffect(()=>{load();},[]);

 return(
  <div>
   <h3>Students</h3>
   {students.map((s,i)=>(
    <p key={i}>{s.name} - {s.course}</p>
   ))}
  </div>
 );
}

export default StudentList;
