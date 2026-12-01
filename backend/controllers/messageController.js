import Conversation from "../models/Conversation.js";
import Message from "../models/Message.js";
import Company from "../models/Company.js";
import createNotification from "../utils/createNotification.js";

// Start a conversation
export const createConversation = async (req, res) => {
  try {
    const { receiverCompanyId } = req.body;

    if (!receiverCompanyId) {
      return res.status(400).json({
        message: "Receiver company ID is required"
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

    // Check if conversation already exists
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

    res.status(201).json({
      message: "Conversation created successfully",
      conversation
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Send a message
export const sendMessage = async (req, res) => {
  try {
    const { content } = req.body;
    const { conversationId } = req.params;

    if (!content?.trim()) {
      return res.status(400).json({
        message: "Message content is required"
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
      conversation: conversationId,
      sender: req.user.id,
      content
    });

    conversation.lastMessage = message._id;
    await conversation.save();
    const recipient = conversation.participants.find(
  participant => participant.toString() !== req.user.id
);

if (recipient) {
  await createNotification({
    recipient,
    sender: req.user.id,
    type: "message",
    content: "You received a new message",
    relatedId: conversation._id
  });
}

    res.status(201).json({
      message: "Message sent successfully",
      data: message
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get conversation messages
export const getMessages = async (req, res) => {
  try {
    const { conversationId } = req.params;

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

    res.status(200).json(messages);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get all conversations
export const getConversations = async (req, res) => {
  try {
    const conversations = await Conversation.find({
      participants: req.user.id
    })
      .populate("participants", "name email")
      .populate("companies", "companyName sector")
      .populate("lastMessage")
      .sort({ updatedAt: -1 });

    res.status(200).json(conversations);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Mark messages as read
export const markMessagesAsRead = async (req, res) => {
  try {
    const { conversationId } = req.params;

    const conversation = await Conversation.findOne({
      _id: conversationId,
      participants: req.user.id
    });

    if (!conversation) {
      return res.status(404).json({
        message: "Conversation not found"
      });
    }

    await Message.updateMany(
      {
        conversation: conversationId,
        sender: { $ne: req.user.id },
        isRead: false
      },
      { isRead: true }
    );

    res.status(200).json({
      message: "Messages marked as read"
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};