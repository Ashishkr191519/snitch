import axios from "axios";

const API_BASE = import.meta.env.VITE_API_URL || "";

export const cartInstance = axios.create({
  baseURL: `${API_BASE}/api/cart`,
  withCredentials: true,
});

cartInstance.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const addItem = async ({ productId, variantId, quantity = 1 }) => {
  const response = await cartInstance.post(`/add/${productId}/${variantId}`, {
    quantity,
  });

  return response.data;
};

export const getCart = async () => {
  const response = await cartInstance.get("/");
  return response.data;
};
export const incrementQuantity = async ({ productId, variantId }) => {
  const response = await cartInstance.patch(
    `/quantity/increment/${productId}/${variantId}`,
  );
  return response.data;
};

export const decrementQuantity = async ({ productId, variantId }) => {
  const response = await cartInstance.patch(
    `/quantity/decrement/${productId}/${variantId}`,
  );
  return response.data;
};
export const removeItem = async ({ productId, variantId }) => {
  const response = await cartInstance.delete(
    `/remove/${productId}/${variantId}`,
  );
  return response.data;
};
export const createCartOrder = async (shippingAddress) => {
  const response = await cartInstance.post("/payment/create/order", {
    shippingAddress,
  });
  return response.data;
};

export const verifyCartOrder = async ({
  razorpay_order_id,
  razorpay_payment_id,
  razorpay_signature,
}) => {
  const response = await cartInstance.post("/payment/verify/order", {
    razorpay_order_id,
    razorpay_payment_id,
    razorpay_signature,
  });
  return response.data;
};
export const getMyOrders = async () => {
  const response = await cartInstance.get("/orders/my-orders");
  return response.data;
};

export const getSellerOrders = async () => {
  const response = await cartInstance.get("/orders/seller-orders");
  return response.data;
};

export const updateOrderStatus = async ({ orderId, orderStatus }) => {
  const response = await cartInstance.patch(`/orders/status/${orderId}`, {
    orderStatus,
  });
  return response.data;
};
