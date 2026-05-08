import express from "express";
import {
  createOrGetChat,
  sendMessage,
  getMessages,
  deleteMessage
} from "../controller/chatController.js";

import { protect } from "../middleware/auth.js";

const router = express.Router();


// 🔥 CREATE OR GET CHAT
router.post("/create", protect, createOrGetChat);


// 🔥 SEND MESSAGE
router.post("/send", protect, sendMessage);


// 🔥 GET MESSAGES (between 2 users)
router.get("/:receiverId", protect, getMessages);


// 🔥 DELETE MESSAGE
router.post("/delete", protect, deleteMessage);


export default router;