import axios from 'axios';

const BASE_URL = 'https://669b3f09276e45187d34eb4e.mockapi.io/api/v1';

export const apiClient = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000,
});
