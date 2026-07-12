import axios from "axios";

// Read API URL from Vite environment variable with a default fallback
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8000/api/v1";

const api = axios.create({
  baseURL: API_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Request Interceptor: Attach JWT token to requests if available
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response Interceptor: Redirect on 401 and handle basic errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      // Clear local auth credentials
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      
      // Redirect to /login
      window.location.href = "/login";
    }
    return Promise.reject(error);
  }
);

export default api;
