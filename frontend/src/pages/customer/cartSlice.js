import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  cart: null,
   total: null,
  subTotal: null,
  loading: false,
  error: null,
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addCartItem: (state, action) => {
      const { product, quantity = 1 } = action.payload;
      const productId = product._id;
      const existingItem = state.cart.items.find((item) => {
        const itemProductId = item.product?._id || item.product;
        return String(itemProductId) === String(productId);
      });

      if (existingItem) {
        existingItem.quantity += quantity;
      } else {
        state.cart.items.push({ product, quantity });
      }
    },
    getCartItems: (state, action) => {
      state.cart = action.payload.cart;
      state.subTotal = action.payload.subTotal;
      state.total = action.payload.total;
    },
  },
});
export const { addCartItem, getCartItems } = cartSlice.actions;

export default cartSlice.reducer;