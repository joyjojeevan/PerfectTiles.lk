import { Router } from "express";
import { getCart, addToCart, updateCartItem, removeFromCart } from "../controllers/cartController.js";
import { requireAuth } from "../middleware/auth.js";

const router = Router();

router.get("/", requireAuth, getCart);
router.post("/", requireAuth, addToCart);
router.put("/", requireAuth, updateCartItem);
router.delete("/:productId", requireAuth, removeFromCart);

export default router;


