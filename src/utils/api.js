import axios from "axios";
import { baseUrl } from "./Constants";

const api = axios.create({
    baseURL: baseUrl,
});

// Attach token to every request
api.interceptors.request.use((config) => {
    const token = localStorage.getItem("token");
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

// Handle 401 (Unauthorized) without importing store
api.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response?.status === (`403||401`)) {
            // Clear token and redirect manually
            localStorage.removeItem("token");
            window.location.href = "/login";
        }
        return Promise.reject(error);
    }
);

export default api;
