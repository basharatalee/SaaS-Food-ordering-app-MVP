import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Checkout from './pages/Checkout';
import Orders from './pages/Orders';
import Navbar from './components/Navbar';


export default function App() {
return (
<div className="min-h-screen bg-gradient-to-b from-white to-gray-50 text-gray-900">
<Navbar />
<main className="container mx-auto px-4 py-8">
<Routes>
<Route path="/" element={<Home />} />
<Route path="/login" element={<Login />} />
<Route path="/register" element={<Register />} />
<Route path="/checkout" element={<Checkout />} />
<Route path="/orders" element={<Orders />} />
</Routes>
</main>
</div>
);
}