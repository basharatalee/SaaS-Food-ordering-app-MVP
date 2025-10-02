import React, { useEffect, useState } from 'react';
import api from '../api';


export default function Orders(){
const [orders, setOrders] = useState([]);
const [loading, setLoading] = useState(true);
const [err, setErr] = useState(null);


useEffect(()=>{
const load = async ()=>{
try{
// for demo: the backend has GET /api/orders/:id and POST /api/orders; listing might not exist
// this uses a protected custom endpoint /api/orders?mine=true (implement on backend if needed)
const res = await api.get('/orders');
setOrders(res.data.orders || [res.data.order].filter(Boolean));
}catch(e){ setErr(e.message); }
finally{ setLoading(false); }
};
load();
},[]);


if(loading) return <div className="text-center">Loading...</div>;
if(err) return <div className="text-center text-red-600">{err}</div>;


return (
<div className="space-y-4">
{orders.length===0 ? (
<div className="text-gray-500">No orders found.</div>
) : orders.map(o => (
<div key={o._id} className="bg-white p-4 rounded shadow">
<div className="flex justify-between items-start">
<div>
<div className="font-semibold">Order #{o._id}</div>
<div className="text-sm text-gray-500">Status: {o.status}</div>
</div>
<div className="text-right">
<div className="font-semibold">${o.total}</div>
<div className="text-sm text-gray-500">Items: {o.items?.length || 0}</div>
</div>
</div>
</div>
))}
</div>
);
}