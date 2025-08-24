import { Router } from "express";
import passport from "passport";
import jwt from "jsonwebtoken";
import User from "../models/User.js";
import "../utils/passport.js";
import bcrypt from "bcryptjs";

const router = Router();

router.get("/google", async (req, res, next) => {
  const googleConfigured = Boolean(process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET);
  const isProduction = process.env.NODE_ENV === "production";

  if (googleConfigured) {
    return passport.authenticate("google", { scope: ["profile", "email"], session: false })(req, res, next);
  }

  if (!isProduction) {
    try {
      const email = "devuser@example.com";
      let user = await User.findOne({ email });
      if (!user) {
        user = await User.create({ email, name: "Dev User", provider: "google", providerId: "dev-local" });
      }
      const token = jwt.sign({ sub: user._id.toString(), email: user.email }, process.env.JWT_SECRET || "dev_secret", {
        expiresIn: "7d",
      });
      res.cookie("token", token, {
        httpOnly: true,
        secure: isProduction,
        sameSite: "lax",
        maxAge: 7 * 24 * 60 * 60 * 1000,
      });
      const clientUrl = process.env.CLIENT_URL || "http://localhost:3000";
      return res.redirect(clientUrl);
    } catch (e) {
      return res.status(500).json({ message: "Dev login failed", error: e.message });
    }
  }

  return res.status(503).json({ message: "Google OAuth not configured" });
});

router.get(
  "/google/callback",
  passport.authenticate("google", { session: false, failureRedirect: "/auth/failed" }),
  (req, res) => {
    const user = req.user;
    const token = jwt.sign({ sub: user.id, email: user.email }, process.env.JWT_SECRET || "dev_secret", {
      expiresIn: "7d",
    });
    res.cookie("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });
    const clientUrl = process.env.CLIENT_URL || "http://localhost:3000";
    res.redirect(clientUrl);
  }
);

router.get("/me", (req, res) => {
  const token = req.cookies?.token;
  if (!token) return res.json(null);
  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET || "dev_secret");
    res.json({ id: payload.sub, email: payload.email });
  } catch {
    res.json(null);
  }
});

router.post("/logout", (req, res) => {
  res.clearCookie("token", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
  });
  res.status(204).end();
});

router.get("/failed", (_req, res) => {
  res.status(401).json({ message: "Google authentication failed" });
});

router.get("/config", (_req, res) => {
  const googleConfigured = Boolean(process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET);
  res.json({
    googleEnabled: googleConfigured,
    clientUrl: process.env.CLIENT_URL || "http://localhost:3000",
  });
});

// Local register
router.post("/register", async (req, res) => {
  try {
    const { email, password, name } = req.body;
    if (!email || !password) return res.status(400).json({ message: "email and password required" });
    const existing = await User.findOne({ email: email.toLowerCase() });
    if (existing) return res.status(409).json({ message: "Email already in use" });
    const passwordHash = await bcrypt.hash(password, 10);
    const user = await User.create({ email: email.toLowerCase(), name, provider: "local", passwordHash });
    const token = jwt.sign({ sub: user._id.toString(), email: user.email }, process.env.JWT_SECRET || "dev_secret", { expiresIn: "7d" });
    res.cookie("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });
    res.status(201).json({ id: user._id.toString(), email: user.email });
  } catch (e) {
    res.status(500).json({ message: "Registration failed" });
  }
});

// Local login
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ message: "email and password required" });
    const user = await User.findOne({ email: email.toLowerCase(), provider: { $in: ["local", "google"] } });
    if (!user || !user.passwordHash) return res.status(401).json({ message: "Invalid credentials" });
    const ok = await bcrypt.compare(password, user.passwordHash);
    if (!ok) return res.status(401).json({ message: "Invalid credentials" });
    const token = jwt.sign({ sub: user._id.toString(), email: user.email }, process.env.JWT_SECRET || "dev_secret", { expiresIn: "7d" });
    res.cookie("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });
    res.json({ id: user._id.toString(), email: user.email });
  } catch (e) {
    res.status(500).json({ message: "Login failed" });
  }
});

export default router;


