import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000/api';

const axiosInstance = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

axiosInstance.interceptors.request.use((config) => {
  const token = localStorage.getItem('todo_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const authService = {
  getUser() {
    const stored = localStorage.getItem('todo_user');
    return stored ? JSON.parse(stored) : null;
  },
  storeUser(user, token) {
    localStorage.setItem('todo_user', JSON.stringify(user));
    localStorage.setItem('todo_token', token);
  },
  logout() {
    localStorage.removeItem('todo_user');
    localStorage.removeItem('todo_token');
  },
  async login(payload) {
    const response = await axiosInstance.post('/auth/login', payload);
    return response.data;
  },
  async register(payload) {
    const response = await axiosInstance.post('/auth/register', payload);
    return response.data;
  },
};

export const taskService = {
  async getTasks(params) {
    const response = await axiosInstance.get('/tasks', { params });
    return response.data;
  },
  async createTask(payload) {
    const response = await axiosInstance.post('/tasks', payload);
    return response.data;
  },
  async updateTask(id, payload) {
    const response = await axiosInstance.put(`/tasks/${id}`, payload);
    return response.data;
  },
  async deleteTask(id) {
    return axiosInstance.delete(`/tasks/${id}`);
  },
};
