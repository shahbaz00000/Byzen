import express from 'express';
const router = express.Router();
import {createProduct, getAllProducts, getSingleProduct, updateProduct, deleteProduct} from '../../controllers/seller/productController.js';
import {isAuthenticated, isSeller} from '../../middlewares/authMiddleware.js';
import upload from '../../middlewares/multerMiddleware.js';



router.post("/seller/products/create", isAuthenticated, isSeller, upload.array('images'), createProduct);

router.get("/seller/products", isAuthenticated, isSeller, getAllProducts);

router.get("/seller/products/:id", isAuthenticated, isSeller, getSingleProduct);

router.put("/seller/products/:id", isAuthenticated, isSeller, upload.single('image'),updateProduct);

router.delete("/seller/products/:id", isAuthenticated, isSeller, deleteProduct);


export default router