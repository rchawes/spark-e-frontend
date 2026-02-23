import axios from 'axios';

// Create an Axios instance pointing to your backend API
const api = axios.create({
  baseURL: 'http://localhost:8080/api', // adjust if your backend runs on a different port
});

// Request interceptor: add the JWT token to every request's Authorization header
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;