import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api",
  timeout: 15000,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("hs_token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (!error.response) {
      // Request never got a response: backend down, wrong VITE_API_URL, CORS block, or timeout.
      error.response = {
        data: {
          message:
            error.code === "ECONNABORTED"
              ? "Request timed out. Is the backend running?"
              : "Can't reach the server. Check that the backend is running and VITE_API_URL is correct.",
        },
      };
    }
    return Promise.reject(error);
  }
);

export default api;
