import axios from 'axios';

const API = axios.create({ baseURL: 'http://localhost:5001/api' });

// Automatically attach token to every request
API.interceptors.request.use((req) => {
  const user = JSON.parse(localStorage.getItem('user'));
  if (user?.token) {
    req.headers.Authorization = `Bearer ${user.token}`;
  }
  return req;
});

// Auth
export const registerUser = (data) => API.post('/auth/register', data);
export const loginUser    = (data) => API.post('/auth/login', data);

// Posts
export const getFeed      = (type = '') => API.get(`/posts${type ? `?type=${type}` : ''}`);
export const createPost   = (data) => API.post('/posts', data);
export const likePost     = (id)   => API.put(`/posts/${id}/like`);
export const deletePost   = (id)   => API.delete(`/posts/${id}`);

// Comments
export const getComments  = (postId)       => API.get(`/posts/${postId}/comments`);
export const addComment   = (postId, data) => API.post(`/posts/${postId}/comments`, data);

// Users
export const getUsers        = (search = '') => API.get(`/users${search ? `?search=${encodeURIComponent(search)}` : ''}`);
export const getUserProfile  = (id) => API.get(`/users/${id}`);
export const getUserPosts    = (id) => API.get(`/users/${id}/posts`);
export const updateProfile   = (id, data) => API.put(`/users/${id}`, data);
export const followUser      = (id) => API.put(`/users/${id}/follow`);
