import { useDispatch } from "react-redux";
import { addItem as addItemApi } from "../service/cart.api";
import { getCart } from "../service/cart.api";
import { setCart } from "../state/cart.slice";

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

  return {
    handleAddToCart,
    handleGetCart,
  };
};
