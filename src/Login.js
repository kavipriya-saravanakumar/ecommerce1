import React from 'react';
import { useState } from 'react';
import "./Login.css";
import { Link } from "react-router-dom";

const Login = () => {
    const [email, setEmail] =useState("");
    const [password, setpassword] =useState("");

    const handleSubmit = (e) => {
      e.preventDefault();
      console.log("Email:",email);
      console.log("Password:",password);
      alert("Login Successfully!");
    };
  return (
    <div class="login-ctn">
        <form class="login-form" onSubmit={handleSubmit}>
            <h2>Login</h2>
            <label>Email</label>
            <input type="email" placeholder="Enter your email" value={email} required onChange={(e)=>setEmail(e.target.value)}></input>
            <label>Password</label>
            <input type="password" placeholder="Password" value={password} required onChange={(e)=>setpassword(e.target.value)}></input>
            <button class="login-btn" type="submit">Login</button>
            <p class="sign-text">Don't Have an Account? <Link to="/signup">Signup</Link> </p>
        </form>
      <div>

      </div>
    </div>
  )
}

export default Login
