import React, { useState } from 'react';
import api from '../api';
import { useNavigate } from 'react-router-dom';


export default function Login() {
const [form, setForm] = useState({ email: '', password: '' });
const [err, setErr] = useState(null);
const [loading, setLoading] = useState(false);
const nav = useNavigate();


const submit = async (e) => {
e.preventDefault();
setLoading(true);
setErr(null);
try {
const res = await api.post('/auth/login', form);
if (res.data?.token) localStorage.setItem('token', res.data.token);
nav('/');
} catch (error) {
setErr(error.message);
} finally { setLoading(false); }
};


return (
<div className="max-w-md mx-auto bg-white p-8 rounded-xl shadow">
<h2 className="text-2xl font-semibold mb-2">Welcome back</h2>
<p className="text-sm text-gray-500 mb-6">Log in to manage orders and checkout.</p>
{err && <div className="text-sm text-red-600 mb-4">{err}</div>}
<form onSubmit={submit} className="space-y-4">
<input value={form.email} onChange={(e)=>setForm({...form, email: e.target.value})} placeholder="Email" type="email" className="w-full p-3 border rounded" required />
<input value={form.password} onChange={(e)=>setForm({...form, password: e.target.value})} placeholder="Password" type="password" className="w-full p-3 border rounded" required />
<button disabled={loading} type="submit" className="w-full py-3 bg-brand text-white rounded font-medium">{loading ? 'Signing in...' : 'Sign in'}</button>
</form>
</div>
);
}