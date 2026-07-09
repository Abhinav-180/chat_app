import { Router } from "express";
import {
  sendMessage,
  fetchMessages,
   deleteMessage ,
  sendMedia
} from "../controllers/message.controller.js";

import protect from "../middleware/auth.middleware.js";
import upload from "../middleware/upload.js"; // multer

const router = Router();

// text message
router.post("/", protect, sendMessage);

// fetch
router.get("/:chatId", protect, fetchMessages);

// 🔥 IMAGE / VIDEO SEND
router.post("/media", protect, upload.single("file"), sendMedia);

router.delete("/:id", protect, deleteMessage);


export default router;
