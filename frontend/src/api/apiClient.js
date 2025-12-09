import axios from "axios";

// Create API instance
const api = axios.create({
  baseURL: "http://localhost:5000/api", // backend URL
});

// Automatically attach token to every request
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

export default api;
