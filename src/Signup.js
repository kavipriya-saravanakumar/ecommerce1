import React from 'react';
import { useState } from 'react';
import "./Signup.css";
import { Link } from "react-router-dom";

const Signup = () => {
    const [name, setName] = useState("");
    const [email, setEmail] =useState("");
    const [password, setpassword] =useState("");
    const [cpassword, setcpassword] =useState("");
    
    const handleSubmit = (e) => {
      
      if(password !== cpassword){
        console.log("Not Match");
        
      }
      alert("Submitted");
    }
  return (
    <div class="Signup-ctn">
        <form class="Signup-form" onSubmit={handleSubmit}>
            <h2>Create an Account</h2>
            <label>Full Name</label>
            <input type="name" placeholder="Enter your name" value={name} required onChange={(e)=>setName(e.target.value)}></input>
            <label>Email</label>
            <input type="email" placeholder="Enter your email" value={email} required onChange={(e)=>setEmail(e.target.value)}></input>
            <label>Password</label>
            <input type="password" placeholder="Password" value={password} required onChange={(e)=>setpassword(e.target.value)}></input>
            <label>Confirm Password</label>
            <input type="password" placeholder="Confirm Password" value={cpassword} required onChange={(e)=>setcpassword(e.target.value)}></input>
            <button class="Signup-btn" type="submit">Signup</button>
            <p class="sign-text">Don't Have an Account? <Link to="/login">Login</Link> </p>
        </form>
      <div>

      </div>
    </div>
  )
}

export default Signup
