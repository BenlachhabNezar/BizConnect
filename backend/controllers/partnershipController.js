import mongoose from "mongoose";
import Partnership from "../models/Partnership.js";
import Company from "../models/Company.js";
import createNotification from "../utils/createNotification.js";

// Send notifications without breaking the main operation
const sendNotification = async (data) => {
  try {
    await createNotification(data);
  } catch (error) {
    console.error("Partnership notification error:", error.message);
  }
};

// Handle unexpected errors
const handleError = (res, error) => {
  console.error("Partnership controller error:", error);

  if (error.code === 11000) {
    return res.status(409).json({
      message: "A similar partnership request already exists"
    });
  }

  return res.status(500).json({
    message: "An internal server error occurred"
  });
};

// Send a partnership request
export const createPartnershipRequest = async (req, res) => {
  try {
    const { receiverCompanyId, message } = req.body || {};

    if (
      typeof receiverCompanyId !== "string" ||
      !receiverCompanyId.trim() ||
      typeof message !== "string" ||
      !message.trim()
    ) {
      return res.status(400).json({
        message: "Receiver company ID and message are required"
      });
    }

    if (!mongoose.isValidObjectId(receiverCompanyId)) {
      return res.status(400).json({
        message: "Invalid company ID"
      });
    }

    const cleanMessage = message.trim();

    if (cleanMessage.length > 2000) {
      return res.status(400).json({
        message: "Message cannot exceed 2000 characters"
      });
    }

    const senderCompany = await Company.findOne({
      owner: req.user.id
    });

    if (!senderCompany) {
      return res.status(404).json({
        message: "You must create a company first"
      });
    }

    const receiverCompany = await Company.findById(
      receiverCompanyId
    );

    if (!receiverCompany) {
      return res.status(404).json({
        message: "Receiver company not found"
      });
    }

    if (senderCompany._id.equals(receiverCompany._id)) {
      return res.status(400).json({
        message: "You cannot send a request to your own company"
      });
    }

    // Prevent duplicate pending requests in either direction
    const existingRequest = await Partnership.findOne({
      status: "pending",
      $or: [
        {
          senderCompany: senderCompany._id,
          receiverCompany: receiverCompany._id
        },
        {
          senderCompany: receiverCompany._id,
          receiverCompany: senderCompany._id
        }
      ]
    });

    if (existingRequest) {
      return res.status(409).json({
        message: "A pending partnership request already exists"
      });
    }

    const request = await Partnership.create({
      senderCompany: senderCompany._id,
      receiverCompany: receiverCompany._id,
      sender: req.user.id,
      receiver: receiverCompany.owner,
      message: cleanMessage
    });

    await sendNotification({
      recipient: receiverCompany.owner,
      sender: req.user.id,
      type: "partnership",
      content: `${senderCompany.companyName} sent you a partnership request`,
      relatedId: request._id
    });

    return res.status(201).json({
      message: "Partnership request sent successfully",
      request
    });

  } catch (error) {
    return handleError(res, error);
  }
};

// Get received requests
export const getReceivedRequests = async (req, res) => {
  try {
    const requests = await Partnership.find({
      receiver: req.user.id
    })
      .populate("senderCompany", "companyName sector")
      .populate("sender", "name email")
      .sort({ createdAt: -1 });

    return res.status(200).json(requests);

  } catch (error) {
    return handleError(res, error);
  }
};

// Get sent requests
export const getSentRequests = async (req, res) => {
  try {
    const requests = await Partnership.find({
      sender: req.user.id
    })
      .populate("receiverCompany", "companyName sector")
      .populate("receiver", "name email")
      .sort({ createdAt: -1 });

    return res.status(200).json(requests);

  } catch (error) {
    return handleError(res, error);
  }
};

// Accept a request
export const acceptPartnershipRequest = async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        message: "Invalid request ID"
      });
    }

    const request = await Partnership.findOneAndUpdate(
      {
        _id: req.params.id,
        receiver: req.user.id,
        status: "pending"
      },
      {
        status: "accepted"
      },
      {
        new: true,
        runValidators: true
      }
    );

    if (!request) {
      return res.status(404).json({
        message: "Pending request not found or you are not authorized"
      });
    }

    await sendNotification({
      recipient: request.sender,
      sender: req.user.id,
      type: "partnership",
      content: "Your partnership request has been accepted",
      relatedId: request._id
    });

    return res.status(200).json({
      message: "Partnership request accepted",
      request
    });

  } catch (error) {
    return handleError(res, error);
  }
};

// Reject a request
export const rejectPartnershipRequest = async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        message: "Invalid request ID"
      });
    }

    const request = await Partnership.findOneAndUpdate(
      {
        _id: req.params.id,
        receiver: req.user.id,
        status: "pending"
      },
      {
        status: "rejected"
      },
      {
        new: true,
        runValidators: true
      }
    );

    if (!request) {
      return res.status(404).json({
        message: "Pending request not found or you are not authorized"
      });
    }

    await sendNotification({
      recipient: request.sender,
      sender: req.user.id,
      type: "partnership",
      content: "Your partnership request has been rejected",
      relatedId: request._id
    });

    return res.status(200).json({
      message: "Partnership request rejected",
      request
    });

  } catch (error) {
    return handleError(res, error);
  }
};

// Cancel a request
export const cancelPartnershipRequest = async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        message: "Invalid request ID"
      });
    }

    const request = await Partnership.findOneAndUpdate(
      {
        _id: req.params.id,
        sender: req.user.id,
        status: "pending"
      },
      {
        status: "cancelled"
      },
      {
        new: true,
        runValidators: true
      }
    );

    if (!request) {
      return res.status(404).json({
        message: "Pending request not found or you are not authorized"
      });
    }

    return res.status(200).json({
      message: "Partnership request cancelled",
      request
    });

  } catch (error) {
    return handleError(res, error);
  }
};