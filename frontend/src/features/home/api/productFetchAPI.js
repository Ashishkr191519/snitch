import axios from 'axios' 


const fetchAllProductApi = axios.create({
    baseURL:"/api/products",
    withCredentials:true
})

export const getAllProducts = async () => {
    const response = await fetchAllProductApi.get("/")
    return response.data
}

export const getSpecificProduct = async (productId) => {
  const response = await fetchAllProductApi.get(`/${productId}`);
  return response.data;

};