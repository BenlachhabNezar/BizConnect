import mongoose from "mongoose";

import Negotiation from "../models/Negotiation.js";
import Product from "../models/Product.js";
import Company from "../models/Company.js";
import createNotification from "../utils/createNotification.js";

const isValidId = (id) =>
  mongoose.isValidObjectId(id);

const serverError = (res, error, operation) => {
  console.error(`${operation} error:`, error);

  return res.status(500).json({
    message: `Server error while ${operation}`
  });
};


// CREATE NEGOTIATION
export const createNegotiation = async (req, res) => {
  try {
    const {
      productId,
      offeredPrice,
      quantity,
      message
    } = req.body;

    if (!isValidId(productId)) {
      return res.status(400).json({
        message: "Invalid product ID"
      });
    }

    if (
      offeredPrice === undefined ||
      !Number.isFinite(Number(offeredPrice)) ||
      Number(offeredPrice) < 0
    ) {
      return res.status(400).json({
        message: "Invalid offered price"
      });
    }

    if (
      quantity === undefined ||
      !Number.isInteger(Number(quantity)) ||
      Number(quantity) < 1
    ) {
      return res.status(400).json({
        message: "Invalid quantity"
      });
    }

    if (
      typeof message !== "string" ||
      !message.trim() ||
      message.trim().length > 2000
    ) {
      return res.status(400).json({
        message: "Message is required and cannot exceed 2000 characters"
      });
    }

    const buyerCompany = await Company.findOne({
      owner: req.user.id
    });

    if (!buyerCompany) {
      return res.status(404).json({
        message: "You must create a company first"
      });
    }

    const product = await Product.findById(productId);

    if (!product) {
      return res.status(404).json({
        message: "Product not found"
      });
    }

    if (product.status !== "available") {
      return res.status(400).json({
        message: "This product is not available"
      });
    }

    if (Number(quantity) > product.quantity) {
      return res.status(400).json({
        message: "Requested quantity exceeds available stock"
      });
    }

    if (product.company.toString() === buyerCompany._id.toString()) {
      return res.status(400).json({
        message: "You cannot negotiate with your own company"
      });
    }

    const sellerCompany = await Company.findById(product.company);

    if (!sellerCompany) {
      return res.status(404).json({
        message: "Seller company not found"
      });
    }

    const negotiation = await Negotiation.create({
      product: product._id,
      buyerCompany: buyerCompany._id,
      sellerCompany: sellerCompany._id,
      buyer: req.user.id,
      seller: sellerCompany.owner,
      offeredPrice: Number(offeredPrice),
      quantity: Number(quantity),
      message: message.trim()
    });

    await createNotification({
      recipient: sellerCompany.owner,
      sender: req.user.id,
      type: "system",
      content: `${buyerCompany.companyName} sent you a negotiation offer`,
      relatedId: negotiation._id
    });

    return res.status(201).json({
      message: "Negotiation request sent successfully",
      negotiation
    });

  } catch (error) {
    return serverError(res, error, "creating negotiation");
  }
};


// GET NEGOTIATIONS RECEIVED BY SELLER
export const getReceivedNegotiations = async (req, res) => {
  try {
    const negotiations = await Negotiation.find({
      seller: req.user.id
    })
      .populate("product", "name price quantity")
      .populate("buyerCompany", "companyName sector")
      .populate("buyer", "name email")
      .sort({ createdAt: -1 });

    return res.status(200).json(negotiations);

  } catch (error) {
    return serverError(res, error, "retrieving received negotiations");
  }
};


// GET NEGOTIATIONS SENT BY BUYER
export const getSentNegotiations = async (req, res) => {
  try {
    const negotiations = await Negotiation.find({
      buyer: req.user.id
    })
      .populate("product", "name price quantity")
      .populate("sellerCompany", "companyName sector")
      .populate("seller", "name email")
      .sort({ createdAt: -1 });

    return res.status(200).json(negotiations);

  } catch (error) {
    return serverError(res, error, "retrieving sent negotiations");
  }
};


// ACCEPT INITIAL NEGOTIATION
export const acceptNegotiation = async (req, res) => {
  try {
    const { id } = req.params;

    if (!isValidId(id)) {
      return res.status(400).json({
        message: "Invalid negotiation ID"
      });
    }

    const negotiation = await Negotiation.findOneAndUpdate(
      {
        _id: id,
        seller: req.user.id,
        status: "pending"
      },
      {
        $set: { status: "accepted" }
      },
      {
        new: true,
        runValidators: true
      }
    );

    if (!negotiation) {
      return res.status(404).json({
        message: "Pending negotiation not found"
      });
    }

    await createNotification({
      recipient: negotiation.buyer,
      sender: req.user.id,
      type: "system",
      content: "Your negotiation offer has been accepted",
      relatedId: negotiation._id
    });

    return res.status(200).json({
      message: "Negotiation accepted successfully",
      negotiation
    });

  } catch (error) {
    return serverError(res, error, "accepting negotiation");
  }
};


// REJECT INITIAL NEGOTIATION
export const rejectNegotiation = async (req, res) => {
  try {
    const { id } = req.params;

    if (!isValidId(id)) {
      return res.status(400).json({
        message: "Invalid negotiation ID"
      });
    }

    const negotiation = await Negotiation.findOneAndUpdate(
      {
        _id: id,
        seller: req.user.id,
        status: "pending"
      },
      {
        $set: { status: "rejected" }
      },
      {
        new: true,
        runValidators: true
      }
    );

    if (!negotiation) {
      return res.status(404).json({
        message: "Pending negotiation not found"
      });
    }

    await createNotification({
      recipient: negotiation.buyer,
      sender: req.user.id,
      type: "system",
      content: "Your negotiation offer has been rejected",
      relatedId: negotiation._id
    });

    return res.status(200).json({
      message: "Negotiation rejected successfully",
      negotiation
    });

  } catch (error) {
    return serverError(res, error, "rejecting negotiation");
  }
};


// MAKE COUNTEROFFER
export const makeCounterOffer = async (req, res) => {
  try {
    const { id } = req.params;

    const {
      counterOfferPrice,
      counterOfferQuantity,
      counterOfferMessage
    } = req.body;

    if (!isValidId(id)) {
      return res.status(400).json({
        message: "Invalid negotiation ID"
      });
    }

    if (
      counterOfferPrice === undefined ||
      !Number.isFinite(Number(counterOfferPrice)) ||
      Number(counterOfferPrice) < 0
    ) {
      return res.status(400).json({
        message: "Invalid counteroffer price"
      });
    }

    if (
      counterOfferQuantity === undefined ||
      !Number.isInteger(Number(counterOfferQuantity)) ||
      Number(counterOfferQuantity) < 1
    ) {
      return res.status(400).json({
        message: "Invalid counteroffer quantity"
      });
    }

    if (
      counterOfferMessage !== undefined &&
      (
        typeof counterOfferMessage !== "string" ||
        counterOfferMessage.trim().length > 1000
      )
    ) {
      return res.status(400).json({
        message: "Counteroffer message cannot exceed 1000 characters"
      });
    }

    const negotiation = await Negotiation.findOne({
      _id: id,
      seller: req.user.id,
      status: "pending"
    });

    if (!negotiation) {
      return res.status(404).json({
        message: "Pending negotiation not found"
      });
    }

    const product = await Product.findById(negotiation.product);

    if (!product || product.status !== "available") {
      return res.status(400).json({
        message: "Product is no longer available"
      });
    }

    if (Number(counterOfferQuantity) > product.quantity) {
      return res.status(400).json({
        message: "Counteroffer quantity exceeds available stock"
      });
    }

    const updatedNegotiation = await Negotiation.findOneAndUpdate(
      {
        _id: id,
        seller: req.user.id,
        status: "pending"
      },
      {
        $set: {
          counterOfferPrice: Number(counterOfferPrice),
          counterOfferQuantity: Number(counterOfferQuantity),
          counterOfferMessage: counterOfferMessage?.trim() || "",
          status: "countered"
        }
      },
      {
        new: true,
        runValidators: true
      }
    );

    if (!updatedNegotiation) {
      return res.status(409).json({
        message: "Negotiation has already been updated"
      });
    }

    await createNotification({
      recipient: updatedNegotiation.buyer,
      sender: req.user.id,
      type: "system",
      content: "The seller has sent you a counteroffer",
      relatedId: updatedNegotiation._id
    });

    return res.status(200).json({
      message: "Counteroffer sent successfully",
      negotiation: updatedNegotiation
    });

  } catch (error) {
    return serverError(res, error, "creating counteroffer");
  }
};


// BUYER ACCEPTS COUNTEROFFER
export const acceptCounterOffer = async (req, res) => {
  try {
    const { id } = req.params;

    if (!isValidId(id)) {
      return res.status(400).json({
        message: "Invalid negotiation ID"
      });
    }

    const negotiation = await Negotiation.findOneAndUpdate(
      {
        _id: id,
        buyer: req.user.id,
        status: "countered"
      },
      {
        $set: { status: "accepted" }
      },
      {
        new: true,
        runValidators: true
      }
    );

    if (!negotiation) {
      return res.status(404).json({
        message: "Counteroffer not found"
      });
    }

    await createNotification({
      recipient: negotiation.seller,
      sender: req.user.id,
      type: "system",
      content: "The buyer has accepted your counteroffer",
      relatedId: negotiation._id
    });

    return res.status(200).json({
      message: "Counteroffer accepted successfully",
      negotiation
    });

  } catch (error) {
    return serverError(res, error, "accepting counteroffer");
  }
};


// BUYER REJECTS COUNTEROFFER
export const rejectCounterOffer = async (req, res) => {
  try {
    const { id } = req.params;

    if (!isValidId(id)) {
      return res.status(400).json({
        message: "Invalid negotiation ID"
      });
    }

    const negotiation = await Negotiation.findOneAndUpdate(
      {
        _id: id,
        buyer: req.user.id,
        status: "countered"
      },
      {
        $set: { status: "rejected" }
      },
      {
        new: true,
        runValidators: true
      }
    );

    if (!negotiation) {
      return res.status(404).json({
        message: "Counteroffer not found"
      });
    }

    await createNotification({
      recipient: negotiation.seller,
      sender: req.user.id,
      type: "system",
      content: "The buyer has rejected your counteroffer",
      relatedId: negotiation._id
    });

    return res.status(200).json({
      message: "Counteroffer rejected successfully",
      negotiation
    });

  } catch (error) {
    return serverError(res, error, "rejecting counteroffer");
  }
};