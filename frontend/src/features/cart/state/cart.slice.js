import { createSlice } from "@reduxjs/toolkit";

const getId = (value) => (value?._id ?? value)?.toString();

const isSameItem = (item, productId, variantId) => {
  return (
    getId(item.product) === productId?.toString() &&
    getId(item.variants) === variantId?.toString()
  );
};

const initialState = {
  items: [],
  totalPrice: 0,
  currency: "INR",
};

const cartSlice = createSlice({
  name: "cart",

  initialState,

  reducers: {
    // Receive the complete aggregation cart object
    setCart: (state, action) => {
      const cart = action.payload;

      state.items = cart?.items ?? [];
      state.totalPrice = cart?.totalPrice ?? 0;
      state.currency = cart?.currency ?? "INR";
    },

    addItem: (state, action) => {
      state.items.push(action.payload);
    },

    incrementCartItem: (state, action) => {
      const { productId, variantId } = action.payload;

      const item = state.items.find((item) =>
        isSameItem(item, productId, variantId),
      );

      if (item) {
        item.quantity += 1;
      }
    },

    decrementCartItem: (state, action) => {
      const { productId, variantId } = action.payload;

      const item = state.items.find((item) =>
        isSameItem(item, productId, variantId),
      );

      if (!item) return;

      if (item.quantity > 1) {
        item.quantity -= 1;
      } else {
        state.items = state.items.filter(
          (item) => !isSameItem(item, productId, variantId),
        );
      }
    },

    removeCartItem: (state, action) => {
      const { productId, variantId } = action.payload;

      state.items = state.items.filter(
        (item) => !isSameItem(item, productId, variantId),
      );
    },
  },
});

export const {
  setCart,
  addItem,
  incrementCartItem,
  decrementCartItem,
  removeCartItem,
} = cartSlice.actions;

export default cartSlice.reducer;
