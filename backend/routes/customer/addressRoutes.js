import express from "express";
const router = express.Router();

import { addAddress, getAddresses, updateAddress, deleteAddress } from "../../controllers/customer/addressController.js";

import {isAuthenticated,isCustomer} from "../../middlewares/authMiddleware.js";

router.post("/customer/address", isAuthenticated, isCustomer, addAddress);
router.get("/customer/address", isAuthenticated, isCustomer, getAddresses);
router.put("/customer/address/:addressId", isAuthenticated, isCustomer, updateAddress);
router.delete("/customer/address/:addressId", isAuthenticated, isCustomer, deleteAddress);

export default router;