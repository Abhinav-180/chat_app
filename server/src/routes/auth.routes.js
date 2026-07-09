import { Router } from "express";
import { register, login, getProfile, updateProfile } from "../controllers/auth.controller.js";
import upload from "../middleware/upload.js";
import protect from "../middleware/auth.middleware.js";   // ⭐ YE ADD KARNA HAI

const router = Router();

router.post("/register", register);
router.post("/login", login);

// profile routes
router.get("/profile", protect, getProfile);
router.put("/profile", protect, upload.single("image"), updateProfile);

export default router;
