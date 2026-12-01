import mongoose from "mongoose";
import Partnership from "../models/Partnership.js";
import Company from "../models/Company.js";
import createNotification from "../utils/createNotification.js";


// Send a partnership request
export const createPartnershipRequest = async (req, res) => {
  try {
    const { receiverCompanyId, message } = req.body;

    if (!receiverCompanyId || !message?.trim()) {
      return res.status(400).json({
        message: "Receiver company ID and message are required"
      });
    }

    if (!mongoose.isValidObjectId(receiverCompanyId)) {
      return res.status(400).json({
        message: "Invalid company ID"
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

    const receiverCompany = await Company.findById(receiverCompanyId);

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

    const existingRequest = await Partnership.findOne({
      senderCompany: senderCompany._id,
      receiverCompany: receiverCompany._id,
      status: "pending"
    });

    if (existingRequest) {
      return res.status(400).json({
        message: "A pending request already exists"
      });
    }

    const request = await Partnership.create({
      senderCompany: senderCompany._id,
      receiverCompany: receiverCompany._id,
      sender: req.user.id,
      receiver: receiverCompany.owner,
      message
    });
    await createNotification({
  recipient: receiverCompany.owner,
  sender: req.user.id,
  type: "partnership",
  content: `${senderCompany.companyName} sent you a partnership request`,
  relatedId: request._id
});

    res.status(201).json({
      message: "Partnership request sent successfully",
      request
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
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

    res.status(200).json(requests);

  } catch (error) {
    res.status(500).json({ message: error.message });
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

    res.status(200).json(requests);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Accept a request
export const acceptPartnershipRequest = async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: "Invalid request ID" });
    }

    const request = await Partnership.findOneAndUpdate(
      {
        _id: req.params.id,
        receiver: req.user.id,
        status: "pending"
      },
      { status: "accepted" },
      { new: true, runValidators: true }
    );

    if (!request) {
      return res.status(404).json({
        message: "Pending request not found"
      });
    }
     await createNotification({
  recipient: request.sender,
  sender: req.user.id,
  type: "partnership",
  content: "Your partnership request has been accepted",
  relatedId: request._id
});

    res.status(200).json({
      message: "Partnership request accepted",
      request
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Reject a request
export const rejectPartnershipRequest = async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: "Invalid request ID" });
    }

    const request = await Partnership.findOneAndUpdate(
      {
        _id: req.params.id,
        receiver: req.user.id,
        status: "pending"
      },
      { status: "rejected" },
      { new: true, runValidators: true }
    );

    if (!request) {
      return res.status(404).json({
        message: "Pending request not found"
      });
    }
     await createNotification({
  recipient: request.sender,
  sender: req.user.id,
  type: "partnership",
  content: "Your partnership request has been rejected",
  relatedId: request._id
});

    res.status(200).json({
      message: "Partnership request rejected",
      request
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Cancel a request
export const cancelPartnershipRequest = async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: "Invalid request ID" });
    }

    const request = await Partnership.findOneAndUpdate(
      {
        _id: req.params.id,
        sender: req.user.id,
        status: "pending"
      },
      { status: "cancelled" },
      { new: true, runValidators: true }
    );

    if (!request) {
      return res.status(404).json({
        message: "Pending request not found"
      });
    }

    res.status(200).json({
      message: "Partnership request cancelled",
      request
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};