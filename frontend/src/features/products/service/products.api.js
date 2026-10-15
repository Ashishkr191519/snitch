import axios from "axios";

const API_BASE = import.meta.env.VITE_API_URL || "";

const productApiInstance = axios.create({
  baseURL: `${API_BASE}/api/products`,
  withCredentials: true,
});

productApiInstance.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const createProduct = async (formdata) => {
  const response = await productApiInstance.post("/", formdata);
  return response.data;
};

export const getAllSellerProducts = async () => {
  const response = await productApiInstance.get("/seller");
  return response.data;
};

export const getSellerSpecificProduct = async (productId) => {
  const response = await productApiInstance.get(`/seller/${productId}`);
  return response.data;
};

export const addProductVariant = async (
  productId,
  variantData,
) => {
  const formData = new FormData();

  formData.append(
    "priceAmount",
    variantData.price.amount,
  );

  formData.append(
    "currency",
    variantData.price.currency,
  );

  formData.append(
    "stock",
    variantData.stock,
  );

  formData.append(
    "attributes",
    JSON.stringify(variantData.attributes || {}),
  );

  // Only upload newly selected files

  if (variantData.images?.length) {
    variantData.images.forEach((image) => {
      if (image instanceof File) {
        formData.append("images", image);
      }
    });
  }

  const response = await productApiInstance.post(
    `/seller/${productId}/variants`,

    formData,
  );

  return response.data;
};

// Seller ke products ke orders fetch karne ke liye
export const getSellerOrders = async () => {
  const response = await axios.get("/api/cart/orders/seller-orders", {
    withCredentials: true,
  });
  return response.data;
};

// Seller dwara order status update karne ke liye (Shipped / Delivered)
export const updateOrderStatus = async ({ orderId, orderStatus }) => {
  const response = await axios.patch(
    `/api/cart/orders/status/${orderId}`,
    { orderStatus },
    { withCredentials: true },
  );
  return response.data;
};
