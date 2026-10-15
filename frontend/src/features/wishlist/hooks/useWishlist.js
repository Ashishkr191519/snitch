import { useDispatch } from "react-redux";
import {
  addToWishlist,
  deleteWishList,
  getWishlist,
} from "../services/wishlist.api";
import {
  addToWishList,
  removeWishList,
  setWishlistItems,
} from "../state/wishlist.slice";

export const useWishlist = () => {
  const dispatch = useDispatch();
  const handleAddToWishlist = async (productId) => {
    try {
      const data = await addToWishlist(productId);
      if (data?.success) {
        dispatch(addToWishList(productId));
      }
      return data;
    } catch (error) {
      console.log(error);
      return null;
    }
  };
  const handlegetWishlist = async () => {
    try {
      const data = await getWishlist();
      const ids = (data?.products || []).map((product) => product._id);
      dispatch(setWishlistItems(ids));
      return data?.products || [];
    } catch (error) {
      console.log(error);
      return [];
    }
  };
  const handleDeleteWishList = async (productId) => {
    try {
      const data = await deleteWishList(productId);

      if (data?.success) {
        dispatch(removeWishList(productId));
      }

      return data;
    } catch (error) {
      console.log(error);

      return null;
    }
  };
  return {
    handleAddToWishlist,
    handlegetWishlist,
    handleDeleteWishList,
  };
};
