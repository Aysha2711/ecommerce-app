import express from "express";
import { addToCart, getCartItems, updateCartQuantity, removeFromCart, markCartAsOrdered } from "../Controllers/cartController.js";
import db from "../config/db.js";

const router = express.Router();

router.post("/add", addToCart);

router.get("/:userId", getCartItems);

router.put("/:cartId", updateCartQuantity);

router.delete("/:cartId", removeFromCart);

router.put("/mark-ordered/:userId", markCartAsOrdered);

router.delete("/clear/:userId", async (req, res) => {
  const { userId } = req.params;
  try {
    await db('cart').where('user_id', userId).del();
    res.status(200).json({ message: "Cart cleared successfully" });
  } catch (err) {
    res.status(500).json({ message: "Failed to clear cart" });
  }
});

export default router;