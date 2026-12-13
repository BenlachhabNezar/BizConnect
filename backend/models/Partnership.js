import mongoose from "mongoose";

const partnershipSchema = new mongoose.Schema(
  {
    senderCompany: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Company",
      required: true
    },

    receiverCompany: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Company",
      required: true
    },

    sender: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    receiver: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    message: {
      type: String,
      required: true,
      trim: true,
      minlength: 1,
      maxlength: 2000
    },

    status: {
      type: String,
      enum: ["pending", "accepted", "rejected", "cancelled"],
      default: "pending"
    }
  },
  {
    timestamps: true
  }
);

// Improve received and sent request lookups
partnershipSchema.index({ receiver: 1, createdAt: -1 });
partnershipSchema.index({ sender: 1, createdAt: -1 });

const Partnership = mongoose.model(
  "Partnership",
  partnershipSchema
);

export default Partnership;