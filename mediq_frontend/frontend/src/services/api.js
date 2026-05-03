import axios from 'axios';
import { API_URL } from '../utils/constants';

const api = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Intercepteur pour ajouter le token d'authentification
api.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');
    if (token) {
        config.headers.Authorization = `Token ${token}`;
    }
    return config;
});

// Donors API
export const donorAPI = {
    getAll: () => api.get('/donors/'),
    getById: (id) => api.get(`/donors/${id}/`),
    create: (data) => api.post('/donors/', data),
    update: (id, data) => api.put(`/donors/${id}/`, data),
    delete: (id) => api.delete(`/donors/${id}/`),
    getStats: () => api.get('/donors/statistics/'),
    search: (query) => api.get(`/donors/search/?q=${query}`),
};

// Auth API
export const authAPI = {
    login: (username, password) => api.post('/login/', { username, password }),
    logout: () => api.post('/logout/'),
};

export default api;