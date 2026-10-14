import { createSlice } from "@reduxjs/toolkit";
const wishlistSlice = createSlice({
  name: "wishlist",
  initialState: {
    items: [],
  },
  reducers: {
    addToWishList: (state, action) => {
      if (!state.items.includes(action.payload)) {
        state.items.push(action.payload);
      }
    },
    setWishlistItems: (state, action) => {
      state.items = action.payload;
    },
    removeWishList: (state, action) => {
      state.items = state.items.filter(
        (productId) => productId !== action.payload,
      );
    },
  },
});
export const { addToWishList, setWishlistItems,removeWishList } = wishlistSlice.actions;
export default wishlistSlice.reducer;
