import express from "express";

import {
  getNotifications,
  getUnreadCount,
  markNotificationAsRead,
  markAllAsRead,
  deleteNotification
} from "../controllers/notificationController.js";

import protect from "../middleware/authMiddleware.js";

const router = express.Router();

// All routes require authentication
router.use(protect);

// Get all notifications
router.get("/", getNotifications);

// Get unread notifications count
router.get("/unread-count", getUnreadCount);

// Mark all notifications as read
router.put("/read-all", markAllAsRead);

// Mark one notification as read
router.put("/:id/read", markNotificationAsRead);

// Delete one notification
router.delete("/:id", deleteNotification);

export default router;