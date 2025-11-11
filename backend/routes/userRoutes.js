import express from "express";
import { registerUser, loginUser, forgotPassword, resetPassword, getAllUsers } from "../Controllers/userController.js";

const router = express.Router();

router.post("/signup", registerUser);
router.post("/login", loginUser);
router.post("/forgot-password", forgotPassword);
router.post("/reset-password/:token", resetPassword);
router.get("/all", getAllUsers);

export default router;
