import express from "express";
import { addAdmin, loginAdmin, getAllAdmins, updateAdmin, deleteAdmin } from "../Controllers/adminController.js";

const router = express.Router();

// Admin routes
router.post("/add", addAdmin);
router.post("/login", loginAdmin);
router.get("/all", getAllAdmins);
router.put("/update/:id", updateAdmin);
router.delete("/delete/:id", deleteAdmin);

export default router;
