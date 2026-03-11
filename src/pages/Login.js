import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";

function Login(){

 const navigate = useNavigate();

 const [username,setUsername] = useState("");
 const [password,setPassword] = useState("");

 const handleLogin = async (e) =>{
  e.preventDefault();

  try{

   const res = await api.post("/auth/login",{
    username,
    password
   });

   localStorage.setItem("token",res.data.accessToken);

   navigate("/todos");

  }catch(err){
   alert("Invalid credentials");
  }

 }

 return(

  <div className="container">

   <div className="card">

    <h2 className="title">Todo App Login</h2>

    <form onSubmit={handleLogin}>

     <input
      className="input"
      placeholder="Username"
      value={username}
      onChange={(e)=>setUsername(e.target.value)}
     />

     <input
      type="password"
      className="input"
      placeholder="Password"
      value={password}
      onChange={(e)=>setPassword(e.target.value)}
     />

     <button className="button">Login</button>

    </form>

   </div>

  </div>

 )

}

export default Login