import express from "express";
const router = express.Router();
import { registerUser,login,refreshAccessToken,logout } from "../../controllers/auth/userController.js";
import { isAuthenticated } from "../../middlewares/authMiddleware.js";

router.post("/auth/register",registerUser);
router.post("/auth/login",login);
router.post("/auth/refresh-access-token",refreshAccessToken);
router.post("/auth/logout",isAuthenticated,logout);

export default router;


