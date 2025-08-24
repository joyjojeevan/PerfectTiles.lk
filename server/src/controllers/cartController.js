import Cart from "../models/Cart.js";

export async function getCart(req, res) {
  const userId = req.user?.id;
  if (!userId) return res.status(401).json({ message: "Unauthorized" });
  const cart = await Cart.findOne({ user: userId }).populate("items.product");
  res.json(cart || { user: userId, items: [] });
}

export async function addToCart(req, res) {
  const userId = req.user?.id;
  if (!userId) return res.status(401).json({ message: "Unauthorized" });
  const { productId, quantity } = req.body;
  if (!productId || !quantity) return res.status(400).json({ message: "productId and quantity required" });

  let cart = await Cart.findOne({ user: userId });
  if (!cart) {
    cart = await Cart.create({ user: userId, items: [] });
  }

  const existing = cart.items.find((i) => i.product.toString() === productId);
  if (existing) {
    existing.quantity += quantity;
  } else {
    cart.items.push({ product: productId, quantity });
  }

  await cart.save();
  await cart.populate("items.product");
  res.status(201).json(cart);
}

export async function updateCartItem(req, res) {
  const userId = req.user?.id;
  if (!userId) return res.status(401).json({ message: "Unauthorized" });
  const { productId, quantity } = req.body;
  if (!productId || quantity === undefined) return res.status(400).json({ message: "productId and quantity required" });

  const cart = await Cart.findOne({ user: userId });
  if (!cart) return res.status(404).json({ message: "Cart not found" });

  const idx = cart.items.findIndex((i) => i.product.toString() === productId);
  if (idx === -1) return res.status(404).json({ message: "Item not found" });

  if (quantity <= 0) {
    cart.items.splice(idx, 1);
  } else {
    cart.items[idx].quantity = quantity;
  }

  await cart.save();
  await cart.populate("items.product");
  res.json(cart);
}

export async function removeFromCart(req, res) {
  const userId = req.user?.id;
  if (!userId) return res.status(401).json({ message: "Unauthorized" });
  const { productId } = req.params;
  const cart = await Cart.findOne({ user: userId });
  if (!cart) return res.status(404).json({ message: "Cart not found" });
  cart.items = cart.items.filter((i) => i.product.toString() !== productId);
  await cart.save();
  await cart.populate("items.product");
  res.json(cart);
}


