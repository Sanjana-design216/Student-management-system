
import React from "react";
import Login from "./components/Login";
import AddStudent from "./components/AddStudent";
import StudentList from "./components/StudentList";

function App() {
 return (
   <div style={{padding:"40px"}}>
     <h2>Student Management System</h2>
     <Login/>
     <AddStudent/>
     <StudentList/>
   </div>
 );
}

export default App;
