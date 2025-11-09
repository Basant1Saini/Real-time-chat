import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const authAPI = {
  register: (userData: { username: string; email: string; password: string }) =>
    api.post('/auth/register', userData),
  login: (credentials: { email: string; password: string }) =>
    api.post('/auth/login', credentials),
};

export const messageAPI = {
  getMessages: (roomId: string) => api.get(`/messages/${roomId}`),
  sendMessage: (messageData: { content: string; room: string }) =>
    api.post('/messages', messageData),
};

export const roomAPI = {
  getRooms: () => api.get('/rooms'),
  createRoom: (roomData: { name: string; isPrivate?: boolean }) =>
    api.post('/rooms/create', roomData),
};

export default api;