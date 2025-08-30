// src/pages/Checkout.js
import React from "react";
import "./Checkout.css";
import { Link } from "react-router-dom";


function Checkout() {
  
  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Checkouted Successfully!");
  }


  return (
    <div className="checkout-container">
      <h2>Checkout</h2>

      <form className="checkout-form" onSubmit={handleSubmit}>
        <label>
          Full Name:
          <input type="text" placeholder="Enter your name" required />
        </label>

        <label>
          Address:
          <textarea placeholder="Enter your address" required></textarea>
        </label>

        <label>
          Payment Method:
          <select>
            <option value="card">Credit/Debit Card</option>
            <option value="cod">Cash on Delivery</option>
          </select>
        </label>
        <Link to="/order">
        <button type="submit" className="checkout-btn" >
          Place Order
        </button></Link>

        
      </form>
    </div>
  );
}

export default Checkout;
