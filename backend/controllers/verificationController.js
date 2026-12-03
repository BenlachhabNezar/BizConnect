import Verification from "../models/Verification.js";
import Company from "../models/Company.js";
import createNotification from "../utils/createNotification.js";

// Submit a verification request
export const submitVerification = async (req, res) => {
  try {
    const company = await Company.findOne({ owner: req.user.id });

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

    if (verification && verification.status === "pending") {
      return res.status(400).json({
        message: "A verification request is already pending."
      });
    }

    if (verification && verification.status === "approved") {
      return res.status(400).json({
        message: "Your company is already verified."
      });
    }

    if (verification) {
      verification.message = req.body.message;
      verification.documents = req.body.documents || [];
      verification.status = "pending";
      verification.adminComment = "";
      verification.reviewedBy = null;
      verification.reviewedAt = null;
      await verification.save();
    } else {
      verification = await Verification.create({
        company: company._id,
        owner: req.user.id,
        message: req.body.message,
        documents: req.body.documents || []
      });
    }

    res.status(201).json({
      message: "Verification request submitted successfully",
      verification
    });
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

// Get my verification status
export const getMyVerification = async (req, res) => {
  try {
    const company = await Company.findOne({ owner: req.user.id });

    if (!company) {
      return res.status(404).json({
        message: "Company not found."
      });
    }

    const verification = await Verification.findOne({
      company: company._id
    });

    res.status(200).json({
      verified: company.verified,
      verification
    });
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

// Get all verification requests (admin)
export const getAllVerifications = async (req, res) => {
  try {
    const verifications = await Verification.find()
      .populate("company")
      .populate("owner", "name email")
      .populate("reviewedBy", "name email")
      .sort({ createdAt: -1 });

    res.status(200).json({
      count: verifications.length,
      verifications
    });
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

// Review a verification request (admin)
export const reviewVerification = async (req, res) => {
  try {
    const { status, adminComment } = req.body;

    if (!["approved", "rejected"].includes(status)) {
      return res.status(400).json({
        message: "Status must be approved or rejected."
      });
    }

    const verification = await Verification.findById(req.params.id);

    if (!verification) {
      return res.status(404).json({
        message: "Verification request not found."
      });
    }

    if (verification.status !== "pending") {
      return res.status(400).json({
        message: "This request has already been reviewed."
      });
    }

    verification.status = status;
    verification.adminComment = adminComment || "";
    verification.reviewedBy = req.user.id;
    verification.reviewedAt = new Date();

    await verification.save();

    const company = await Company.findById(verification.company);

    if (company) {
      company.verified = status === "approved";
      await company.save();
    }

    await createNotification({
      recipient: verification.owner,
      sender: req.user.id,
      type: "system",
      content: status === "approved"
        ? "Your company verification request has been approved."
        : "Your company verification request has been rejected.",
      relatedId: verification._id
    });

    res.status(200).json({
      message: `Verification request ${status} successfully.`,
      verification
    });
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};