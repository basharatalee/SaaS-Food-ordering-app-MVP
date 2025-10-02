import axios from 'axios';


const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000/api';


const api = axios.create({
baseURL: API_URL,
headers: { 'Content-Type': 'application/json' }
});


// attach token if present
api.interceptors.request.use((config) => {
const token = localStorage.getItem('token');
if (token) config.headers.Authorization = `Bearer ${token}`;
return config;
});


// simple response interceptor for errors
api.interceptors.response.use(
(res) => res,
(err) => {
// unify error message
const message = err.response?.data?.message || err.response?.data?.msg || err.message;
return Promise.reject(new Error(message));
}
);


export default api;