import { useDispatch } from "react-redux";

import {
  addItem as addItemApi,
  decrementQuantity,
  incrementQuantity,
  removeItem,
  getCart,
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

      console.log("Aggregation Cart Response:", res);

      // Aggregation response: cart is an array
      const cartData = res?.cart?.[0];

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

  // Add item
  const handleAddToCart = async ({ productId, variantId, quantity = 1 }) => {
    try {
      const response = await addItemApi({
        productId,
        variantId,
        quantity,
      });

      // Fetch updated aggregation response
      await handleGetCart();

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

  return {
    handleAddToCart,
    handleGetCart,
    handleIncrementCartItem,
    handleDecrementCartItem,
    handleRemoveCartItem,
  };
};
