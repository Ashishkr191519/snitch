import axios from "axios";


const API_BASE = import.meta.env.VITE_API_URL || "";

const wishlistInstance = axios.create({
  baseURL: `${API_BASE}/api/wishlist`,
  withCredentials: true,
});

wishlistInstance.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});


export const addToWishlist = async (productId) => {
    const response = await wishlistInstance.post(`/add/${productId}`)
    return response.data;
} 
export const getWishlist = async() => {
    const response = await wishlistInstance.get("/");
    return response.data
}
export const deleteWishList = async (productId) => {
    const response = await wishlistInstance.delete(`/${productId}`)
    return response.data
}