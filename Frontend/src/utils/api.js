import axios from 'axios';
import { getToken } from './authStorage';

const API = axios.create({
  baseURL: 'http://localhost:8084/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Attach JWT token to every request automatically using unified storage utility
API.interceptors.request.use((config) => {
  const token = getToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auth endpoints
export const loginUser = (data) => API.post('/auth/login', data);
export const registerUser = (data) => API.post('/auth/register', data);


// Profile endpoints
export const getProfile = () => API.get('/farmer/profile');
export const updateProfile = (data) => API.put('/farmer/profile', data);

export default API;
