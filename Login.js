
import React,{useState} from "react";
import axios from "axios";

function Login(){
 const [username,setUsername]=useState("");
 const [password,setPassword]=useState("");

 const login=async()=>{
  const res=await axios.post("http://localhost:5000/login",{username,password});
  localStorage.setItem("token",res.data.token);
  alert("Login successful");
 };

 return(
  <div>
   <h3>Login</h3>
   <input placeholder="username" onChange={e=>setUsername(e.target.value)}/>
   <input placeholder="password" type="password" onChange={e=>setPassword(e.target.value)}/>
   <button onClick={login}>Login</button>
  </div>
 );
}

export default Login;
