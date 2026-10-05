import { useDispatch } from "react-redux";
import { addItem as addItemApi, decrementQuantity, incrementQuantity, removeItem } from "../service/cart.api";
import { getCart } from "../service/cart.api";
import { decrementCartItem, incrementCartItem, removeCartItem, setCart } from "../state/cart.slice";

export const useCart = () => {
  const dispatch = useDispatch();

  const handleAddToCart = async ({ productId, variantId, quantity = 1 }) => {
    const response = await addItemApi({
      productId,
      variantId,
      quantity,
    });
    dispatch(setCart(response.cart.items));

    return response;
  };
  const handleGetCart = async () => {
    const res = await getCart();

    dispatch(setCart(res.cart.items));
    console.log(res);

    return res;
  };
  const handleIncrementCartItem = async({productId,variantId}) => {
    const data = await incrementQuantity({productId,variantId})
    dispatch(incrementCartItem({productId,variantId}))
  }
    const handleDecrementCartItem = async({productId,variantId}) => {
    const data = await decrementQuantity({productId,variantId})
    dispatch(decrementCartItem({productId,variantId}))
  }
  const handleRemoveCartItem = async ({ productId, variantId }) => {
  try {
    await removeItem({ productId, variantId });
    dispatch(removeCartItem({ productId, variantId }));
  } catch (error) {
    console.log(error.response?.data || error.message);
  }
};


  return {
    handleAddToCart,
    handleGetCart,
    handleIncrementCartItem,
    handleDecrementCartItem,
    handleRemoveCartItem
  };
};
