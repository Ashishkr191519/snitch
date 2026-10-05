import { createSlice } from "@reduxjs/toolkit";

// product populated ho ya plain id, dono case handle karta hai
const getId = (value) => (value?._id ?? value)?.toString();

const isSameItem = (item, productId, variantId) =>
  getId(item.product) === productId?.toString() &&
  getId(item.variants) === variantId?.toString();

const cartSlice = createSlice({
  name: "cart",
  initialState: {
    items: [],
  },
  reducers: {
    setCart: (state, action) => {
      state.items = action.payload;
    },
    addItem: (state, action) => {
      state.items.push(action.payload);
    },
    incrementCartItem: (state, action) => {
      const { productId, variantId } = action.payload;
      const item = state.items.find((i) => isSameItem(i, productId, variantId));
      if (item) item.quantity += 1;
    },
    decrementCartItem: (state, action) => {
      const { productId, variantId } = action.payload;
      const item = state.items.find((i) => isSameItem(i, productId, variantId));
      if (!item) return;

      if (item.quantity > 1) {
        item.quantity -= 1;
      } else {
        state.items = state.items.filter(
          (i) => !isSameItem(i, productId, variantId),
        );
      }
    },
    removeCartItem: (state, action) => {
      const { productId, variantId } = action.payload;
      state.items = state.items.filter(
        (i) => !isSameItem(i, productId, variantId),
      );
    },
  },
});

export const { setCart, addItem, incrementCartItem, decrementCartItem ,removeCartItem } =
  cartSlice.actions;

export default cartSlice.reducer;
