import express from "express";
const router = express.Router();
import {addCategory,getAllCategories} from "../../controllers/seller/categoryController.js";

router.post("/seller/create-category", addCategory);
router.get("/seller/categories",getAllCategories);

export default router;