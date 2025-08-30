import React from 'react';
import { Link } from "react-router-dom";
import "./Home.css";
import img1 from "./assets/img1.jpg";

const Home = () => {
  return (
    
    <div>
      <header class="header">
      <div class="head-name">EazyShop</div>
      <nav class="navlink">
        <Link to="./men"><button>Men</button></Link>
        <Link to="./women"><button>Women</button></Link>
        <button>Kids</button>
      </nav>
      <div class="cartsection">
        <Link to ="/cart">
            <button class="cart-btn1">Cart</button>
        </Link>

      </div>
      <div class="loginsection">
        <Link to ="/login">
            <button class="login-btn1">Login</button>
        </Link>

      </div>
      </header>
      <main class="main-content">
        <div class="main-text">
        <p>Welcome to EazyShop!!</p>
        <h2>Your shop for Men, Women,<br></br> and Kids fashion...</h2>
        </div>
        <div class="main-side">
        <img src={img1} alt="img" class="main-img" />
        </div>
      </main>
      <footer class="footer">
        <p>@ 2025 EazyShop.All Rights reserved.</p>
      </footer>
    </div>
  );
}

export default Home;
