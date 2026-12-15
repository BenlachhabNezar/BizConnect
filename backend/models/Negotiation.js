import mongoose from "mongoose";

const negotiationSchema = new mongoose.Schema(
  {
    product: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Product",
      required: true
    },

    buyerCompany: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Company",
      required: true
    },

    sellerCompany: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Company",
      required: true
    },

    buyer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    seller: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    offeredPrice: {
      type: Number,
      required: true,
      min: 0
    },

    counterOfferPrice: {
      type: Number,
      min: 0,
      default: null
    },

    counterOfferQuantity: {
      type: Number,
      min: 1,
      default: null
    },

    counterOfferMessage: {
      type: String,
      trim: true,
      maxlength: 1000,
      default: ""
    },

    quantity: {
      type: Number,
      required: true,
      min: 1,
      validate: {
        validator: Number.isInteger,
        message: "Quantity must be an integer"
      }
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
      enum: [
        "pending",
        "accepted",
        "rejected",
        "countered",
        "cancelled"
      ],
      default: "pending"
    }
  },
  {
    timestamps: true
  }
);

negotiationSchema.index({ seller: 1, status: 1, createdAt: -1 });
negotiationSchema.index({ buyer: 1, status: 1, createdAt: -1 });
negotiationSchema.index({ product: 1 });

const Negotiation = mongoose.model(
  "Negotiation",
  negotiationSchema
);

export default Negotiation;