import React, { useState } from 'react';
import OrderCard from '../components/OrderCard';
import { useNavigate } from 'react-router-dom';


const demoItems = [
{ id: 1, name: 'Pizza', price: 7.5 },
{ id: 2, name: 'Burger', price: 5 },
{ id: 3, name: 'Samosa Pack', price: 3 }
];


export default function Home(){
const [cart, setCart] = useState([]);
const nav = useNavigate();


const add = (item) => setCart(c => {
const found = c.find(x => x.id === item.id);
if(found) return c.map(x => x.id === item.id ? {...x, qty: x.qty+1} : x);
return [...c, {...item, qty:1}];
});


return (
<div className="grid grid-cols-1 md:grid-cols-3 gap-6">
<div className="md:col-span-2">
<div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
{demoItems.map(it => (
<div key={it.id} className="p-4 bg-white rounded shadow hover:shadow-lg transition">
<div className="flex items-start justify-between">
<div>
<h3 className="font-semibold">{it.name}</h3>
<div className="text-sm text-gray-500">Delicious & fresh</div>
</div>
<div className="text-lg font-bold">${it.price.toFixed(2)}</div>
</div>
<div className="mt-4 flex gap-2">
<button onClick={()=>add(it)} className="px-3 py-2 bg-accent rounded text-white">Add</button>
<button className="px-3 py-2 border rounded">Details</button>
</div>
</div>
))}
</div>
</div>


<aside className="bg-white p-4 rounded shadow">
<h4 className="font-semibold">Cart</h4>
{cart.length===0 ? (
<div className="text-sm text-gray-500 mt-2">Your cart is empty</div>
) : (
<div className="space-y-2 mt-2">
{cart.map(c=> <OrderCard key={c.id} item={c} />)}
<div className="mt-4">
<button onClick={()=>nav('/checkout')} className="w-full py-3 bg-brand text-white rounded">Checkout</button>
</div>
</div>
)}
</aside>
</div>
);
}