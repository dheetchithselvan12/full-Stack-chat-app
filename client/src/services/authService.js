import axios from "axios";

export const API_URL =
    import.meta.env.VITE_API_URL ||
    (import.meta.env.MODE === "development" ? "http://localhost:5000/api" : "/api");

export const loginuser = (data) => {
    return axios.post(`${API_URL}/auth/login`,data)
};

export const registerUser = (data) => {
    return axios.post(`${API_URL}/auth/signup`,data)
};

export const forgotPassword = (data) => {
    return axios.post(`${API_URL}/auth/forgot-password`,data)
};


export const resetPassword = (token, data) => {
    return axios.post(`${API_URL}/auth/reset-password/${token}`, data)
}

export const updateProfile = (data) => {
    const token = localStorage.getItem("token");

    // Send both the standard Bearer token and the legacy `token` header.
    const headers = token
        ? { Authorization: `Bearer ${token}`, token }
        : {};

    return axios.put(`${API_URL}/auth/profile`, data, { headers });
}
