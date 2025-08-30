import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route} from "react-router-dom";
import './App.css';
import Home from './Home';
import Login from './Login';
import Signup from './Signup';
import Cart from './Cart';
import Checkout from './Checkout';
import Men from './Men';
import Women from './Women';
import Order from './Order';

function App() {

  const [cart, setCart]= useState([]);

  const addToCart = (item) => {
    setCart([...cart, item]);
  };

  

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />}></Route>
        <Route path="/login" element={<Login />}></Route>
        <Route path="/signup" element={<Signup />}></Route>

        <Route path="/cart" element={<Cart cart={cart} setCart={setCart} />}></Route>

        <Route path="/checkout" element={<Checkout />}></Route>
        <Route path="/men" element={<Men addToCart={addToCart}/>}></Route>
        <Route path="/women" element={<Women addToCart={addToCart} />}></Route>
        <Route path="/order" element={<Order />}></Route>
      </Routes>
    </Router>
  );
}

export default App;
