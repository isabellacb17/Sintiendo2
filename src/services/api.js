import axios from "axios"

const BASE_URL =  "http://127.0.0.1:8000"
const api = axios.create({
    baseURL: BASE_URL,
    headers: {
        "Content-Type": "application/json"
    }

});

api.interceptors.request.use((config) => {
  const token = sessionStorage.getItem("token"); // ojo: en producción considerar httpOnly cookie
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
}, (error) => Promise.reject(error));


export default api;