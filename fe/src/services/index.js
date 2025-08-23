import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:3001',
});

// Adicionamos os métodos POST para cada entidade
api.interceptors.request.use(async config => {
    if (config.method === 'post' || config.method === 'put') {
        config.headers['Content-Type'] = 'application/json';
    }
    return config;
});

export default api;
