import express from "express";
const router = express.Router();
import { getProducts, getProductById } from "../../controllers/customer/productController.js";

// get all products
router.get("/customer/products", getProducts);

// get single product
router.get("/customer/products/:id", getProductById);

export default router;