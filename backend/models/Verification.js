import mongoose from "mongoose";

const verificationSchema = new mongoose.Schema(
  {
    company: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Company",
      required: true,
      unique: true
    },

    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    documents: {
      type: [{
        type: String,
        trim: true,
        maxlength: 2048
      }],
      default: [],
      validate: {
        validator: (documents) =>
          documents.length <= 10 &&
          documents.every((doc) => doc.length > 0),
        message: "Maximum 10 valid document references allowed."
      }
    },

    message: {
      type: String,
      required: true,
      trim: true,
      minlength: 10,
      maxlength: 2000
    },

    status: {
      type: String,
      enum: ["pending", "approved", "rejected"],
      default: "pending"
    },

    adminComment: {
      type: String,
      trim: true,
      maxlength: 1000,
      default: ""
    },

    reviewedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null
    },

    reviewedAt: {
      type: Date,
      default: null
    }
  },
  {
    timestamps: true
  }
);

verificationSchema.index({ status: 1, createdAt: -1 });

const Verification = mongoose.model(
  "Verification",
  verificationSchema
);

export default Verification;