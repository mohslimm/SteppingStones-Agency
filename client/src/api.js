import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
});

// Request interceptor — attach JWT from sessionStorage (safer than localStorage)
api.interceptors.request.use(
  (config) => {
    const token = sessionStorage.getItem('adminToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor — auto-logout on 401 (expired/invalid token)
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Token expired or invalid — clear session and reload to show login screen
      sessionStorage.removeItem('adminToken');
      // Only reload if currently on an admin route
      // DISABLED FOR DEBUGGING: window.location.reload() makes it hard to see CORS errors
      // if (window.location.pathname.includes('admin')) {
      //   window.location.reload();
      // }
    }
    return Promise.reject(error);
  }
);

export default api;
