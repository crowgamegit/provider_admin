import axios from 'axios';
import { API_URL } from '../../shared/constants.ts';
import { authStore } from '../../features/auth/stores/auth-store.ts';

export const http = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

http.interceptors.request.use(
  (config) => {
    config.headers.Authorization = `Bearer ${localStorage.getItem('token')}`;

    return config;
  },
);

http.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.status === 401) {
      localStorage.removeItem('token');
      authStore.setLoggedIn(false);
    }

    return Promise.reject(error);
  },
);
