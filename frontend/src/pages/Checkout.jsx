import React, { useState } from 'react';
import api from '../api';


export default function Checkout(){
const [form, setForm] = useState({ pickupAddress: '', dropoffAddress: '' });
const [loading, setLoading] = useState(false);
const [msg, setMsg] = useState(null);


const placeOrder = async (e) => {
e.preventDefault();
setLoading(true); setMsg(null);
try{
// create a minimal order object: backend expects items, pickupAddress, dropoffAddress
const orderPayload = {
items: [{ name: 'Demo Item', sku: 'demo-1', qty: 1, price: 10 }],
pickupAddress: form.pickupAddress,
dropoffAddress: form.dropoffAddress,
deliveryFee: 2
};
const res = await api.post('/orders', orderPayload);
setMsg('Order created! ID: ' + res.data.order._id);
}catch(err){ setMsg(err.message); }
finally { setLoading(false); }
};


return (
<div className="max-w-2xl mx-auto bg-white p-6 rounded shadow">
<h3 className="text-xl font-semibold mb-4">Checkout</h3>
{msg && <div className="mb-4 text-sm text-green-600">{msg}</div>}
<form onSubmit={placeOrder} className="space-y-4">
<textarea value={form.pickupAddress} onChange={(e)=>setForm({...form, pickupAddress: e.target.value})} placeholder="Pickup address" className="w-full p-3 border rounded" required />
<textarea value={form.dropoffAddress} onChange={(e)=>setForm({...form, dropoffAddress: e.target.value})} placeholder="Dropoff address" className="w-full p-3 border rounded" required />
<button disabled={loading} className="w-full py-3 bg-brand text-white rounded">{loading? 'Placing...' : 'Place order'}</button>
</form>
</div>
);
}