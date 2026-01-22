import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:5000/api', // Alamat server Express kamu
});

export default api;