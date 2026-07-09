import { Router } from "express";
import protect from "../middleware/auth.middleware.js";
import User from "../models/User.js";

const router = Router();

// 🔥 get logged in user
router.get("/me", protect, (req, res) => {
  res.json(req.user);
});

// 🔥 get all users except me (IMPORTANT)
router.get("/", protect, async (req, res) => {
  try {
    const users = await User.find({
      _id: { $ne: req.user._id },
    }).select("-password");

    res.json(users);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

export default router;
