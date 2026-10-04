import axios from "axios";

const cartInstance = axios.create({
  baseURL: "/api/cart",
  withCredentials: true,
});

export const addItem = async ({ productId, variantId, quantity = 1 }) => {
  const response = await cartInstance.post(`/add/${productId}/${variantId}`, {
    quantity,
  });

  return response.data;
};

export const getCart = async () => {
  const response = await cartInstance.get("/");
  return response.data
}
