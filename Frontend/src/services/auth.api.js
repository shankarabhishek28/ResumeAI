import axios from "axios"

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "https://resumeai-ue80.onrender.com";

const api = axios.create({
    baseURL: API_BASE_URL,
    withCredentials: true
})
api.interceptors.response.use(
    (response) => response,
    async (error) => {
        const originalRequest = error.config;

        // Network error
        if (!error.response) {
            return Promise.reject(error);
        }

        // Don't intercept the refresh request itself
        const publicRoutes = [
            "/api/auth/login",
            "/api/auth/register",
            "/api/auth/refresh-token",
        ];

        if (publicRoutes.includes(originalRequest.url)) {
            return Promise.reject(error);
        }

        // Only retry once
        if (
            error.response.status === 401 &&
            !originalRequest._retry
        ) {
            originalRequest._retry = true;

            try {
                await refreshToken();

                // Retry the original request
                return api(originalRequest);
            } catch (refreshError) {
                return Promise.reject(refreshError);
            }
        }

        return Promise.reject(error);
    }
);

export async function registerUser({ username, email, password }) {
    try {
        const response = await api.post('/api/auth/register', {
            username, email, password
        })
        return response.data
    } catch (error) {
        throw error.response.data
    }
}

export async function loginUser({ email, password }) {
    try {
        const response = await api.post('/api/auth/login', {
            email, password
        })
        return response.data
    } catch (error) {
        throw error.response.data
    }
}
export async function refreshToken() {
    try {
        const res = await api.post('/api/auth/refresh-token')
        return res.data
    } catch (error) {
        throw error.response.data
    }
}
export async function logoutUser() {
    try {
        const response = await api.post('/api/auth/logout')
        return response.data
    } catch (error) {
        throw error.response.data
    }
}

export async function getMe() {
    try {
        const response = await api.get('/api/auth/get-me')
        return response.data
    } catch (err) {
        console.log(err)
    }
}