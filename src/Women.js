import React, { useState } from 'react';
import "./Women.css";
import dress5 from "./assets/dress1.jpg";
import dress6 from "./assets/dress1.jpg";
import dress7 from "./assets/dress1.jpg";

const Women = ({addToCart})  => {
    const [womenDress] = useState([
      {
        id:1,
        name:"Dress1",
        price:1200,
        image: dress5,
      },
      {
        id:2,
        name:"Dress2",
        price:1500,
        image: dress6,

      },
      {
        id: 3,
        name: "Formal Dress",
        price: 2299,
        image: dress7,
      },
    ]);
  return (
    <div class="women-ctn">
      <h3><center>Women's Collections</center></h3>
      <div class="women-grid">
      {womenDress.map((item)=>(
        <div key={item.id} class="women-card">
            <img src={item.image} name={item.name} class="women-img" />
            <h3>{item.name}</h3>
            <p>{item.price}</p>
            <button onClick={(e) => addToCart(item)}>
        Add To Cart
      </button>
        </div>
        
      ))};
      </div>
      
    </div>
  );
}

export default Women
