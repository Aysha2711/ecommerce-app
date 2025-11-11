import express from "express";
import { getDashboardStats, getLowStockProducts } from "../Controllers/dashboardController.js";

const router = express.Router();

router.get("/stats", getDashboardStats);
router.get("/low-stock", getLowStockProducts);

export default router;