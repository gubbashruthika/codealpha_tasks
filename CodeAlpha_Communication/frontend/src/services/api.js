import axios from 'axios';
import { API_BASE_URL } from '../config';

const API = axios.create({ baseURL: `${API_BASE_URL}/api` });

API.interceptors.request.use((req) => {
  const user = JSON.parse(localStorage.getItem('user'));
  if (user?.token) req.headers.Authorization = `Bearer ${user.token}`;
  return req;
});

export const registerUser = (data) => API.post('/auth/register', data);
export const loginUser    = (data) => API.post('/auth/login', data);
export const getRooms     = ()     => API.get('/rooms');
export const createRoom   = (data) => API.post('/rooms', data);
export const joinRoom     = (data) => API.post('/rooms/join', data);
export const uploadFile   = (data) => API.post('/files', data, {
  headers: { 'Content-Type': 'multipart/form-data' }
});
