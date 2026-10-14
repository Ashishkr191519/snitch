import axios from "axios";


const wishlistInstance = axios.create({
    baseURL:"/api/wishlist",
    withCredentials:true
})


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