import mongoose from "mongoose";
import Notification from "../models/Notification.js";

const createNotification = async ({
  recipient,
  sender = null,
  type,
  content,
  relatedId = null
}) => {
  try {
    if (!mongoose.isValidObjectId(recipient)) {
      throw new Error("Invalid notification recipient");
    }

    if (sender && !mongoose.isValidObjectId(sender)) {
      throw new Error("Invalid notification sender");
    }

    if (
      !["partnership", "message", "opportunity", "system"].includes(type)
    ) {
      throw new Error("Invalid notification type");
    }

    if (
      typeof content !== "string" ||
      !content.trim() ||
      content.trim().length > 500
    ) {
      throw new Error("Invalid notification content");
    }

    if (relatedId && !mongoose.isValidObjectId(relatedId)) {
      throw new Error("Invalid related ID");
    }

    const notification = await Notification.create({
      recipient,
      sender,
      type,
      content: content.trim(),
      relatedId
    });

    return notification;

  } catch (error) {
    console.error("Notification creation failed:", error.message);

    // Notifications are best-effort:
    // a notification failure should not interrupt the main operation.
    return null;
  }
};

export default createNotification;