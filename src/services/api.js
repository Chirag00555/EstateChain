import axios from 'axios';

const api = axios.create({
  baseURL: '/api',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor - attach auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor - handle errors globally
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/auth';
    }
    return Promise.reject(error);
  }
);

// ──── Auth ────
export const authAPI = {
  login: (data) => api.post('/auth/login', data),
  register: (data) => api.post('/auth/register', data),
  logout: () => api.post('/auth/logout'),
  me: () => api.get('/auth/me'),
};

// ──── Properties ────
export const propertiesAPI = {
  getAll: (params) => api.get('/properties', { params }),
  getById: (id) => api.get(`/properties/${id}`),
  create: (data) => api.post('/properties', data),
  update: (id, data) => api.put(`/properties/${id}`, data),
  delete: (id) => api.delete(`/properties/${id}`),
  transfer: (id, data) => api.post(`/properties/${id}/transfer`, data),
  verify: (id) => api.get(`/properties/${id}/verify`),
};

// ──── Transactions ────
export const transactionsAPI = {
  getAll: (params) => api.get('/transactions', { params }),
  getById: (id) => api.get(`/transactions/${id}`),
  getByProperty: (propertyId) => api.get(`/transactions?propertyId=${propertyId}`),
};

// ──── Documents ────
export const documentsAPI = {
  getAll: (propertyId) => api.get(`/documents?propertyId=${propertyId}`),
  upload: (data) => api.post('/documents', data),
  delete: (id) => api.delete(`/documents/${id}`),
};

// ──── Notifications ────
export const notificationsAPI = {
  getAll: () => api.get('/notifications'),
  markRead: (id) => api.patch(`/notifications/${id}/read`),
  markAllRead: () => api.patch('/notifications/read-all'),
};

// ──── Fraud Alerts ────
export const fraudAPI = {
  getAll: () => api.get('/fraud-alerts'),
  getById: (id) => api.get(`/fraud-alerts/${id}`),
  update: (id, data) => api.patch(`/fraud-alerts/${id}`, data),
};

export default api;
