import axios from 'axios';

const API = axios.create({
  baseURL: '/api',
});

// Add token to requests
API.interceptors.request.use((req) => {
  const token = localStorage.getItem('token');
  if (token) {
    req.headers.Authorization = `Bearer ${token}`;
  }
  return req;
});

// Auth API
export const authAPI = {
  register: (data) => API.post('/auth/register', data),
  login: (data) => API.post('/auth/login', data),
  getMe: () => API.get('/auth/me'),
};

// Store API  
export const storeAPI = {
  getAll: () => API.get('/stores'),
  getById: (id) => API.get(`/stores/${id}`),
  create: (data) => API.post('/stores', data),
  search: (query) => API.get(`/stores/search/${query}`),
  getMyStores: () => API.get('/stores/owner/my-stores'),
};

// Rating API
export const ratingAPI = {
  submit: (data) => API.post('/ratings', data),
  getMyRatings: () => API.get('/ratings/my-ratings'),
  getStoreRatings: (storeId) => API.get(`/ratings/store/${storeId}`),
  checkRating: (storeId) => API.get(`/ratings/check/${storeId}`),
};

// Dashboard API
export const dashboardAPI = {
  getStats: () => API.get('/dashboard/stats'),
};

// User API
export const userAPI = {
  getAll: () => API.get('/users'),
  updatePassword: (data) => API.put('/users/password', data),
};