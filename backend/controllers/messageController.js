import mongoose from "mongoose";

import Conversation from "../models/Conversation.js";
import Message from "../models/Message.js";
import Company from "../models/Company.js";
import createNotification from "../utils/createNotification.js";

const isValidId = (id) => /^[0-9a-fA-F]{24}$/.test(String(id));

// START A CONVERSATION
export const createConversation = async (req, res) => {
  try {
    const { receiverCompanyId } = req.body;

    if (!isValidId(receiverCompanyId)) {
      return res.status(400).json({
        message: "Invalid receiver company ID"
      });
    }

    const senderCompany = await Company.findOne({
      owner: req.user.id
    });

    if (!senderCompany) {
      return res.status(404).json({
        message: "Create your company first"
      });
    }

    const receiverCompany = await Company.findById(receiverCompanyId);

    if (!receiverCompany) {
      return res.status(404).json({
        message: "Receiver company not found"
      });
    }

    if (senderCompany._id.equals(receiverCompany._id)) {
      return res.status(400).json({
        message: "You cannot message your own company"
      });
    }

    if (receiverCompany.owner.toString() === req.user.id) {
      return res.status(400).json({
        message: "You cannot start a conversation with yourself"
      });
    }

    // Check whether a conversation already exists
    const existingConversation = await Conversation.findOne({
      participants: {
        $all: [req.user.id, receiverCompany.owner],
        $size: 2
      }
    });

    if (existingConversation) {
      return res.status(200).json({
        message: "Conversation already exists",
        conversation: existingConversation
      });
    }

    const conversation = await Conversation.create({
      participants: [req.user.id, receiverCompany.owner],
      companies: [senderCompany._id, receiverCompany._id]
    });

    return res.status(201).json({
      message: "Conversation created successfully",
      conversation
    });

  } catch (error) {
    console.error("Create conversation error:", error);

    return res.status(500).json({
      message: "Server error while creating conversation"
    });
  }
};


// SEND A MESSAGE
export const sendMessage = async (req, res) => {
  try {
    const { content } = req.body;
    const { conversationId } = req.params;

    if (!isValidId(conversationId)) {
      return res.status(400).json({
        message: "Invalid conversation ID"
      });
    }

    if (typeof content !== "string" || !content.trim()) {
      return res.status(400).json({
        message: "Message content is required"
      });
    }

    const cleanContent = content.trim();

    if (cleanContent.length > 2000) {
      return res.status(400).json({
        message: "Message cannot exceed 2000 characters"
      });
    }

    const conversation = await Conversation.findOne({
      _id: conversationId,
      participants: req.user.id
    });

    if (!conversation) {
      return res.status(404).json({
        message: "Conversation not found"
      });
    }

    const message = await Message.create({
      conversation: conversation._id,
      sender: req.user.id,
      content: cleanContent
    });

    conversation.lastMessage = message._id;
    await conversation.save();

    // Notify the other participant
    const recipient = conversation.participants.find(
      participant => participant.toString() !== req.user.id
    );

    if (recipient) {
      try {
        await createNotification({
          recipient,
          sender: req.user.id,
          type: "message",
          content: "You received a new message",
          relatedId: conversation._id
        });
      } catch (notificationError) {
        console.error("Message notification error:", notificationError);
      }
    }

    return res.status(201).json({
      message: "Message sent successfully",
      data: message
    });

  } catch (error) {
    console.error("Send message error:", error);

    return res.status(500).json({
      message: "Server error while sending message"
    });
  }
};


// GET CONVERSATION MESSAGES
export const getMessages = async (req, res) => {
  try {
    const { conversationId } = req.params;

    if (!isValidId(conversationId)) {
      return res.status(400).json({
        message: "Invalid conversation ID"
      });
    }

    const conversation = await Conversation.findOne({
      _id: conversationId,
      participants: req.user.id
    });

    if (!conversation) {
      return res.status(404).json({
        message: "Conversation not found"
      });
    }

    const messages = await Message.find({
      conversation: conversationId
    })
      .populate("sender", "name email")
      .sort({ createdAt: 1 });

    return res.status(200).json(messages);

  } catch (error) {
    console.error("Get messages error:", error);

    return res.status(500).json({
      message: "Server error while retrieving messages"
    });
  }
};


// GET ALL CONVERSATIONS
export const getConversations = async (req, res) => {
  try {
    const conversations = await Conversation.find({
      participants: req.user.id
    })
      .populate("participants", "name email")
      .populate("companies", "companyName sector")
      .populate("lastMessage")
      .sort({ updatedAt: -1 });

    return res.status(200).json(conversations);

  } catch (error) {
    console.error("Get conversations error:", error);

    return res.status(500).json({
      message: "Server error while retrieving conversations"
    });
  }
};


// MARK MESSAGES AS READ
export const markMessagesAsRead = async (req, res) => {
  try {
    const { conversationId } = req.params;

    if (!isValidId(conversationId)) {
      return res.status(400).json({
        message: "Invalid conversation ID"
      });
    }

    const conversation = await Conversation.findOne({
      _id: conversationId,
      participants: req.user.id
    });

    if (!conversation) {
      return res.status(404).json({
        message: "Conversation not found"
      });
    }

    const result = await Message.updateMany(
      {
        conversation: conversationId,
        sender: { $ne: req.user.id },
        isRead: false
      },
      {
        $set: { isRead: true }
      }
    );

    return res.status(200).json({
      message: "Messages marked as read",
      modifiedCount: result.modifiedCount
    });

  } catch (error) {
    console.error("Mark messages as read error:", error);

    return res.status(500).json({
      message: "Server error while marking messages as read"
    });
  }
};