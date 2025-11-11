import express from "express";
import { getAllOrders, getOrderDetails, createOrder, getUserOrders } from "../Controllers/orderController.js";

const router = express.Router();

router.post("/create", createOrder);
router.get("/", getAllOrders);
router.get("/user/:userId", getUserOrders);
router.get("/:orderId", getOrderDetails);

export default router;