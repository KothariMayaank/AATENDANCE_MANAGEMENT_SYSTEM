import axios from 'axios';

// Default to backend server running on port 5000, or whatever Vite proxy maps if we use it
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

export default api;
