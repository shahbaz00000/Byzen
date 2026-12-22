import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../pages/auth/authSlicer";
import productReducer from "../pages/seller/sellerProductSlice";
import cartReducer from "../pages/customer/cartSlice";

const store = configureStore({
  reducer: {
    auth: authReducer,
    product: productReducer,
    cart: cartReducer,
  },
});

export default store;