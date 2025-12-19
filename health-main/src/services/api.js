import axios from 'axios';

const API = axios.create({ baseURL: 'http://localhost:5000/api/v1' });

export const registerUser = (userData) => API.post('/user/register', userData);
export const loginUser = (userData) => API.post('/user/login', userData);
export const getDoctors = () => API.get('/user/doctors');
