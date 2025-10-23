// frontend/src/utils/api.js
import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api",
  headers: { "Content-Type": "application/json" }
});

// Request interceptor: always attach token from localStorage if present.
// Uses "Bearer <token>" for compatibility with common convention.
api.interceptors.request.use(
  (config) => {
    try {
      const token = localStorage.getItem("cb_token");
      if (token) {
        config.headers = config.headers || {};
        config.headers.Authorization = `Bearer ${token}`;
      }
    } catch (err) {
      // ignore localStorage errors
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Optional: response interceptor to log 401s (you can remove if you like)
api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err?.response?.status === 401) {
      // client-side cleanup on 401: remove local token/user so app returns to login
      try {
        localStorage.removeItem("cb_token");
        localStorage.removeItem("cb_user");
      } catch (e) {}
    }
    return Promise.reject(err);
  }
);

export const setAuthToken = (token) => {
  if (token) api.defaults.headers.common["Authorization"] = `Bearer ${token}`;
  else delete api.defaults.headers.common["Authorization"];
};

export default api;
