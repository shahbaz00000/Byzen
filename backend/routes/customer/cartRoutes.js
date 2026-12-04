import express from "express";
const router = express.Router();
import { addToCart, getCartItems, removeFromCart } from "../../controllers/customer/cartController.js";
import {isAuthenticated,isCustomer} from "../../middlewares/authMiddleware.js";

// add product to cart
router.post("/customer/cart/:productId", isAuthenticated,isCustomer, addToCart);

// get cart items
router.get("/customer/cart", isAuthenticated, isCustomer, getCartItems);

// remove product from cart
router.delete("/customer/cart/:productId", isAuthenticated, isCustomer, removeFromCart);

export default router;