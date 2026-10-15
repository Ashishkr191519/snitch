import { useDispatch } from "react-redux";

import {
  addItem as addItemApi,
  decrementQuantity,
  incrementQuantity,
  removeItem,
  getCart,
  createCartOrder,
  verifyCartOrder,
  getMyOrders
} from "../service/cart.api";

import {
  decrementCartItem,
  incrementCartItem,
  removeCartItem,
  setCart,
} from "../state/cart.slice";

export const useCart = () => {
  const dispatch = useDispatch();

  // Fetch cart using aggregation API
  const handleGetCart = async () => {
    try {
      const res = await getCart();

      const cartData = res?.cart; // ab object hai, [0] nahi

      if (cartData) {
        dispatch(setCart(cartData));
      } else {
        dispatch(
          setCart({
            items: [],
            totalPrice: 0,
            currency: "INR",
          }),
        );
      }

      return res;
    } catch (error) {
      console.error("Get Cart Error:", error.response?.data || error.message);
      throw error;
    }
  };

  const handleAddToCart = async ({ productId, variantId, quantity = 1 }) => {
    try {
      const response = await addItemApi({
        productId,
        variantId,
        quantity,
      });

      // Update cart state in background without blocking navigation
      handleGetCart().catch((err) =>
        console.error("Cart background refresh error:", err.message)
      );

      return response;
    } catch (error) {
      console.error(
        "Add To Cart Error:",
        error.response?.data || error.message,
      );

      throw error;
    }
  };

  // Increment quantity
  const handleIncrementCartItem = async ({ productId, variantId }) => {
    try {
      await incrementQuantity({
        productId,
        variantId,
      });

      // Fetch updated cart and calculated totals
      await handleGetCart();
    } catch (error) {
      console.error(
        "Increment Quantity Error:",
        error.response?.data || error.message,
      );

      throw error;
    }
  };

  // Decrement quantity
  const handleDecrementCartItem = async ({ productId, variantId }) => {
    try {
      await decrementQuantity({
        productId,
        variantId,
      });

      // Fetch updated cart and calculated totals
      await handleGetCart();
    } catch (error) {
      console.error(
        "Decrement Quantity Error:",
        error.response?.data || error.message,
      );

      throw error;
    }
  };

  // Remove item
  const handleRemoveCartItem = async ({ productId, variantId }) => {
    try {
      await removeItem({
        productId,
        variantId,
      });

      // Fetch updated cart
      await handleGetCart();
    } catch (error) {
      console.error(
        "Remove Cart Item Error:",
        error.response?.data || error.message,
      );

      throw error;
    }
  };
  // create cart orders
  const handleCreateCartOrder = async (shippingAddress) => {
    const data = await createCartOrder(shippingAddress);
    return data.order;
  };
  const handleVerifyCartOrder = async ({
    razorpay_order_id,
    razorpay_payment_id,
    razorpay_signature,
  }) => {
    const data = await verifyCartOrder({
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
    });
    if (data?.success) {
      dispatch(
        setCart({
          items: [],
          totalPrice: 0,
          currency: "INR",
        }),
      );
    }
    return data.success;
  };
  const handleGetMyOrders = async () => {
    const data = await getMyOrders();
    return data.orders || [];
  };


  return {
    handleAddToCart,
    handleGetCart,
    handleIncrementCartItem,
    handleDecrementCartItem,
    handleRemoveCartItem,
    handleCreateCartOrder,
    handleVerifyCartOrder,
    handleGetMyOrders
  };
};
