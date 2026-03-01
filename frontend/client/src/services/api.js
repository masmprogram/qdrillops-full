// QDrillOps API Service
import axios from 'axios';

// Create axios instance with base URL
const api = axios.create({
  baseURL: '/api', // This will be proxied to backend by Nginx
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  }
});

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('Global_Token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle errors
api.interceptors.response.use(
  (response) => {
    return response.data;
  },
  (error) => {
    if (error.response?.status === 401) {
      // Handle unauthorized access
      localStorage.removeItem('Global_Token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Auth API
export const authApi = {
  login: (credentials) => api.post('/v1/auth/login', credentials),
  logout: () => {
    localStorage.removeItem('Global_Token');
  }
};

// Dictionary API
export const dictApi = {
  getDicts: (type) => api.get(`/v1/dicts/${type}`),
  getAllDicts: () => api.get('/v1/dicts')
};

// I18n API
export const i18nApi = {
  getLocale: (locale) => api.get(`/v1/i18n/${locale}`)
};

// Dimensions API
export const dimensionsApi = {
  getDimensions: () => api.get('/v1/dimensions')
};

export default api;