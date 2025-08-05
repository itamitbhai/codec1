// src/App.jsx
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Cart from "./pages/cart";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Cancel from "./pages/Cancel";
import Success from "./pages/Success";
import Checkout from "./pages/Checkout";



export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
         <Route path="/checkout" element={<Checkout />} />
         <Route path="/success" element={<Success />} />
          <Route path="/cancel" element={<Cancel />} />

      </Routes>
    </Router>
  );
}
