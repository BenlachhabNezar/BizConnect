import express from "express";

import {
  createConversation,
  sendMessage,
  getMessages,
  getConversations,
  markMessagesAsRead
} from "../controllers/messageController.js";

import protect from "../middleware/authMiddleware.js";

const router = express.Router();

router.use(protect);

// Create a conversation
router.post("/conversations", createConversation);

// Get all conversations
router.get("/conversations", getConversations);

// Send a message
router.post("/conversations/:conversationId/messages", sendMessage);

// Get conversation messages
router.get("/conversations/:conversationId/messages", getMessages);

// Mark messages as read
router.put("/conversations/:conversationId/read", markMessagesAsRead);

export default router;