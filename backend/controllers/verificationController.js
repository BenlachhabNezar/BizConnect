import mongoose from "mongoose";
import Verification from "../models/Verification.js";
import Company from "../models/Company.js";
import createNotification from "../utils/createNotification.js";

const isValidId = (id) =>
  mongoose.Types.ObjectId.isValid(id);

const serverError = (res) =>
  res.status(500).json({
    message: "Internal server error."
  });

// SUBMIT VERIFICATION
export const submitVerification = async (req, res) => {
  try {
    const { message, documents = [] } = req.body;

    if (
      typeof message !== "string" ||
      message.trim().length < 10 ||
      message.trim().length > 2000
    ) {
      return res.status(400).json({
        message: "Message must contain between 10 and 2000 characters."
      });
    }

    if (
      !Array.isArray(documents) ||
      documents.length > 10 ||
      documents.some(
        (doc) =>
          typeof doc !== "string" ||
          !doc.trim() ||
          doc.trim().length > 2048
      )
    ) {
      return res.status(400).json({
        message: "Provide a maximum of 10 valid document references."
      });
    }

    const company = await Company.findOne({
      owner: req.user.id
    });

    if (!company) {
      return res.status(404).json({
        message: "Company not found. Create a company first."
      });
    }

    if (company.verified) {
      return res.status(400).json({
        message: "Your company is already verified."
      });
    }

    let verification = await Verification.findOne({
      company: company._id
    });

    if (verification?.status === "pending") {
      return res.status(400).json({
        message: "A verification request is already pending."
      });
    }

    if (verification?.status === "approved") {
      return res.status(400).json({
        message: "Your company is already verified."
      });
    }

    if (verification) {
      verification.message = message.trim();
      verification.documents = documents.map((doc) => doc.trim());
      verification.status = "pending";
      verification.adminComment = "";
      verification.reviewedBy = null;
      verification.reviewedAt = null;

      await verification.save();
    } else {
      verification = await Verification.create({
        company: company._id,
        owner: req.user.id,
        message: message.trim(),
        documents: documents.map((doc) => doc.trim())
      });
    }

    return res.status(201).json({
      message: "Verification request submitted successfully.",
      verification
    });

  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        message: "A verification request already exists for this company."
      });
    }

    return serverError(res);
  }
};

// GET MY VERIFICATION STATUS
export const getMyVerification = async (req, res) => {
  try {
    const company = await Company.findOne({
      owner: req.user.id
    });

    if (!company) {
      return res.status(404).json({
        message: "Company not found."
      });
    }

    const verification = await Verification.findOne({
      company: company._id
    });

    return res.status(200).json({
      verified: company.verified,
      verification
    });

  } catch (error) {
    return serverError(res);
  }
};

// GET ALL VERIFICATIONS (ADMIN)
export const getAllVerifications = async (req, res) => {
  try {
    const verifications = await Verification.find()
      .populate("company")
      .populate("owner", "name email")
      .populate("reviewedBy", "name email")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      count: verifications.length,
      verifications
    });

  } catch (error) {
    return serverError(res);
  }
};

// REVIEW VERIFICATION (ADMIN)
export const reviewVerification = async (req, res) => {
  try {
    const { status, adminComment = "" } = req.body;
    const { id } = req.params;

    if (!isValidId(id)) {
      return res.status(400).json({
        message: "Invalid verification ID."
      });
    }

    if (!["approved", "rejected"].includes(status)) {
      return res.status(400).json({
        message: "Status must be approved or rejected."
      });
    }

    if (
      typeof adminComment !== "string" ||
      adminComment.trim().length > 1000
    ) {
      return res.status(400).json({
        message: "Admin comment must be a string of maximum 1000 characters."
      });
    }

    // Only one admin can review a pending request.
    const verification = await Verification.findOneAndUpdate(
      {
        _id: id,
        status: "pending"
      },
      {
        $set: {
          status,
          adminComment: adminComment.trim(),
          reviewedBy: req.user.id,
          reviewedAt: new Date()
        }
      },
      {
        new: true,
        runValidators: true
      }
    );

    if (!verification) {
      const existing = await Verification.findById(id);

      if (!existing) {
        return res.status(404).json({
          message: "Verification request not found."
        });
      }

      return res.status(400).json({
        message: "This request has already been reviewed."
      });
    }

    const company = await Company.findByIdAndUpdate(
      verification.company,
      {
        $set: {
          verified: status === "approved"
        }
      },
      {
        new: true
      }
    );

    if (!company) {
      return res.status(404).json({
        message: "Associated company not found."
      });
    }

    await createNotification({
      recipient: verification.owner,
      sender: req.user.id,
      type: "system",
      content:
        status === "approved"
          ? "Your company verification request has been approved."
          : "Your company verification request has been rejected.",
      relatedId: verification._id
    });

    return res.status(200).json({
      message: `Verification request ${status} successfully.`,
      verification
    });

  } catch (error) {
    return serverError(res);
  }
};