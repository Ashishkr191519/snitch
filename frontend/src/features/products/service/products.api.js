import axios from "axios";

const productApiInstance = axios.create({
  baseURL: "/api/products",
  withCredentials: true,
});

export const createProduct = async (formdata) => {
  const response = await productApiInstance.post("/", formdata);
  return response.data;
};

export const getAllSellerProducts = async () => {
  const response = await productApiInstance.get("/seller");
  return response.data;
};

