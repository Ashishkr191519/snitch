import axios from "axios";

const API_BASE = import.meta.env.VITE_API_URL || "";

const fetchAllProductApi = axios.create({
  baseURL: `${API_BASE}/api/products`,
  withCredentials: true,
});

fetchAllProductApi.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const getAllProducts = async () => {
  const response = await fetchAllProductApi.get("/");
  return response.data;
};

export const getSpecificProduct = async (productId) => {
  const response = await fetchAllProductApi.get(`/${productId}`);
  return response.data;
};