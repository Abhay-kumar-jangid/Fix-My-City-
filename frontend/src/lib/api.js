import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

// Get server base URL (without /api) for static files like images
export const getServerBaseURL = () => {
  const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
  // Remove /api from the end if present
  return apiUrl.replace(/\/api$/, '');
};

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Handle token expiration
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Auth API
export const authAPI = {
  signup: (data) => api.post('/auth/signup', data),
  login: (data) => api.post('/auth/login', data),
};

// Issues API
export const issuesAPI = {
  create: (formData) => api.post('/issues', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  }),
  getUserIssues: (userId) => api.get(`/issues/user/${userId}`),
  getAllIssues: () => api.get('/issues'),
  getRecentIssues: (limit = 6) => {
    // Create a separate axios instance without auth for public endpoint
    const publicApi = axios.create({
      baseURL: API_URL,
      headers: { 'Content-Type': 'application/json' },
    });
    return publicApi.get(`/issues/recent?limit=${limit}`);
  },
  getIssue: (issueId) => api.get(`/issues/${issueId}`),
  updateStatus: (issueId, status) => api.put(`/issues/${issueId}/status`, { status }),
};

export default api;


