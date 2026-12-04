import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../pages/auth/authSlicer";
import productReducer from "../pages/seller/sellerProductSlice";

const store = configureStore({
  reducer: {
    auth: authReducer,
    product: productReducer,
  },
});

export default store;