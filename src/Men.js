import React, { useState } from "react";
import "./Men.css";
import men1 from "./assets/men1.jpg";
import men2 from "./assets/men2.jpg";
import men3 from "./assets/men3.jpg";

function Men({ addToCart }) {
  const [menClothes] = useState([
    {
      id: 1,
      name: "Casual Dress",
      price: 999,
      image: men1,
    },
    {
      id: 2,
      name: "Formal Dress",
      price: 1299,
      image: men2,
    },
    {
      id: 3,
      name: "Casuals",
      price: 699,
      image: men3,
    },
    
  ]);

  return (
    <div className="men-container">
      <h2>Men's Collection</h2>
      <div className="men-grid">
        {menClothes.map((item) => (
          <div className="men-card" key={item.id}>
            <img src={item.image} alt={item.name} className="men-img" />
            <h3>{item.name}</h3>
            <p>₹{item.price}</p>
            <button onClick={(e) => addToCart(item)}>Add to Cart</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Men;
