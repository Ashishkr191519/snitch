import axios from "axios";

const API_BASE = import.meta.env.VITE_API_URL || "";

const authApiInstance = axios.create({
  baseURL: `${API_BASE}/api/auth`,
  withCredentials: true,
});

authApiInstance.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const registerUser = async (credential) => {
  const response = await authApiInstance.post("/register", credential);
  return response.data;
};

export const loginUser = async (credential) => {
  const response = await authApiInstance.post("/login", credential);
  return response.data;
};

export const getMeUser = async () => {
  const response = await authApiInstance.get("/getMe");
  return response.data;
};

export const logoutUser = async () => {
  const response = await authApiInstance.post("/logout");
  return response.data;
};

export const forgotPasswordUser = async (data) => {
  const response = await authApiInstance.post("/forgot-password", data);
  return response.data;
};

export const resetPasswordUser = async (data) => {
  const response = await authApiInstance.post("/reset-password", data);
  return response.data;
};

export const getSellerStatusApi = async () => {
  const response = await authApiInstance.get("/seller-status");
  return response.data;
};


