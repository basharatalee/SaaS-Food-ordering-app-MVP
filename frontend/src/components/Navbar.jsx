import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import clsx from 'clsx';


export default function Navbar() {
const navigate = useNavigate();
const token = localStorage.getItem('token');


const logout = () => {
localStorage.removeItem('token');
navigate('/login');
};


return (
<nav className="bg-white shadow-sm">
<div className="container mx-auto px-4 py-4 flex items-center justify-between">
<Link to="/" className="flex items-center gap-3">
<div className="w-10 h-10 rounded-lg bg-gradient-to-br from-brand to-accent flex items-center justify-center text-white font-bold">D</div>
<div>
<div className="text-lg font-semibold">DeliveryNow</div>
<div className="text-xs text-gray-500">Fast • Reliable • Simple</div>
</div>
</Link>


<div className="flex items-center gap-4">
<Link to="/" className="text-sm hover:text-brand">Shop</Link>
<Link to="/orders" className="text-sm hover:text-brand">My Orders</Link>
{token ? (
<button onClick={logout} className="px-4 py-2 bg-brand text-white rounded-md text-sm">Logout</button>
) : (
<div className="flex gap-2">
<Link to="/login" className="text-sm px-3 py-2 hover:bg-gray-100 rounded">Login</Link>
<Link to="/register" className="text-sm px-3 py-2 bg-brand text-white rounded">Sign up</Link>
</div>
)}
</div>
</div>
</nav>
);
}