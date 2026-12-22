import express from "express";
const router = express.Router();

import { createOrder,getUserOrders} from "../../controllers/customer/orderController.js";
import {isAuthenticated,isCustomer} from "../../middlewares/authMiddleware.js";

router.post("/customer/create-order/:cartId", isAuthenticated, isCustomer, createOrder);
router.get("/customer/get-orders", isAuthenticated, isCustomer, getUserOrders);


export default router;