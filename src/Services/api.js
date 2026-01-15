
import axios from 'axios';

const api = axios.create({
    baseURL: 'http://localhost:3001',
    headers: {
        'Content-Type': 'application/json'
    }
});

export const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

export default api;
