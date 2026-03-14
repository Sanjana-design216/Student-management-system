
const express = require("express");
const cors = require("cors");
const jwt = require("jsonwebtoken");

const app = express();
app.use(cors());
app.use(express.json());

const SECRET = "studentappsecret";

let students = [];
let users = [{username:"admin", password:"admin"}];

app.post("/login",(req,res)=>{
 const {username,password} = req.body;
 const user = users.find(u=>u.username===username && u.password===password);
 if(!user){
   return res.status(401).json({message:"Invalid credentials"});
 }
 const token = jwt.sign({username},SECRET);
 res.json({token});
});

function authenticate(req,res,next){
 const header = req.headers["authorization"];
 if(!header) return res.status(403).json({message:"No token"});
 const token = header.split(" ")[1];
 jwt.verify(token,SECRET,(err,user)=>{
   if(err) return res.status(403).json({message:"Invalid token"});
   req.user = user;
   next();
 });
}

app.get("/students",authenticate,(req,res)=>{
 res.json(students);
});

app.post("/students",authenticate,(req,res)=>{
 students.push(req.body);
 res.json(req.body);
});

app.put("/students/:id",authenticate,(req,res)=>{
 students[req.params.id] = req.body;
 res.json(req.body);
});

app.delete("/students/:id",authenticate,(req,res)=>{
 students.splice(req.params.id,1);
 res.json({message:"Deleted"});
});

app.listen(5000,()=>console.log("Server running on port 5000"));
