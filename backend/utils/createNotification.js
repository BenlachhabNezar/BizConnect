import Notification from "../models/Notification.js";

const createNotification = async ({
  recipient,
  sender,
  type,
  content,
  relatedId = null
}) => {
  try {
    await Notification.create({
      recipient,
      sender,
      type,
      content,
      relatedId
    });
  } catch (error) {
    console.error("Notification creation failed:", error.message);
  }
};

export default createNotification;