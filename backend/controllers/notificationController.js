import mongoose from "mongoose";
import Notification from "../models/Notification.js";

// GET ALL NOTIFICATIONS
export const getNotifications = async (req, res) => {
  try {
    const notifications = await Notification.find({
      recipient: req.user.id
    })
      .populate("sender", "name email")
      .sort({ createdAt: -1 });

    return res.status(200).json(notifications);

  } catch (error) {
    console.error("Get notifications error:", error);

    return res.status(500).json({
      message: "Server error while retrieving notifications"
    });
  }
};


// GET UNREAD NOTIFICATIONS COUNT
export const getUnreadCount = async (req, res) => {
  try {
    const count = await Notification.countDocuments({
      recipient: req.user.id,
      isRead: false
    });

    return res.status(200).json({
      unreadCount: count
    });

  } catch (error) {
    console.error("Unread count error:", error);

    return res.status(500).json({
      message: "Server error while counting notifications"
    });
  }
};


// MARK ONE NOTIFICATION AS READ
export const markNotificationAsRead = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        message: "Invalid notification ID"
      });
    }

    const notification = await Notification.findOneAndUpdate(
      {
        _id: id,
        recipient: req.user.id
      },
      {
        $set: { isRead: true }
      },
      {
        new: true,
        runValidators: true
      }
    );

    if (!notification) {
      return res.status(404).json({
        message: "Notification not found"
      });
    }

    return res.status(200).json({
      message: "Notification marked as read",
      notification
    });

  } catch (error) {
    console.error("Mark notification as read error:", error);

    return res.status(500).json({
      message: "Server error while updating notification"
    });
  }
};


// MARK ALL NOTIFICATIONS AS READ
export const markAllAsRead = async (req, res) => {
  try {
    const result = await Notification.updateMany(
      {
        recipient: req.user.id,
        isRead: false
      },
      {
        $set: { isRead: true }
      }
    );

    return res.status(200).json({
      message: "All notifications marked as read",
      modifiedCount: result.modifiedCount
    });

  } catch (error) {
    console.error("Mark all notifications as read error:", error);

    return res.status(500).json({
      message: "Server error while updating notifications"
    });
  }
};


// DELETE ONE NOTIFICATION
export const deleteNotification = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        message: "Invalid notification ID"
      });
    }

    const notification = await Notification.findOneAndDelete({
      _id: id,
      recipient: req.user.id
    });

    if (!notification) {
      return res.status(404).json({
        message: "Notification not found"
      });
    }

    return res.status(200).json({
      message: "Notification deleted successfully"
    });

  } catch (error) {
    console.error("Delete notification error:", error);

    return res.status(500).json({
      message: "Server error while deleting notification"
    });
  }
};