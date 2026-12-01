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
      trim: true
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

const Partnership = mongoose.model(
  "Partnership",
  partnershipSchema
);

export default Partnership;