import mongoose from "mongoose";
import Negotiation from "../models/Negotiation.js";
import Product from "../models/Product.js";
import Company from "../models/Company.js";
import createNotification from "../utils/createNotification.js";

// Create a negotiation
export const createNegotiation = async (req, res) => {
  try {
    const { productId, offeredPrice, quantity, message } = req.body;

    // Validate required fields
    if (
      !productId ||
      offeredPrice === undefined ||
      quantity === undefined ||
      !message?.trim()
    ) {
      return res.status(400).json({
        message: "All fields are required"
      });
    }

    if (!mongoose.isValidObjectId(productId)) {
      return res.status(400).json({
        message: "Invalid product ID"
      });
    }

    if (
      !Number.isFinite(Number(offeredPrice)) ||
      Number(offeredPrice) < 0 ||
      !Number.isInteger(Number(quantity)) ||
      Number(quantity) < 1
    ) {
      return res.status(400).json({
        message: "Invalid price or quantity"
      });
    }

    // Find buyer company
    const buyerCompany = await Company.findOne({
      owner: req.user.id
    });

    if (!buyerCompany) {
      return res.status(404).json({
        message: "You must create a company first"
      });
    }

    // Find product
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

    // Prevent negotiating with your own company
    if (product.company.toString() === buyerCompany._id.toString()) {
      return res.status(400).json({
        message: "You cannot negotiate with your own company"
      });
    }

    // Find seller company
    const sellerCompany = await Company.findById(product.company);

    if (!sellerCompany) {
      return res.status(404).json({
        message: "Seller company not found"
      });
    }

    // Create negotiation
    const negotiation = await Negotiation.create({
      product: product._id,
      buyerCompany: buyerCompany._id,
      sellerCompany: sellerCompany._id,
      buyer: req.user.id,
      seller: sellerCompany.owner,
      offeredPrice: Number(offeredPrice),
      quantity: Number(quantity),
      message
    });

    await createNotification({
  recipient: sellerCompany.owner,
  sender: req.user.id,
  type: "system",
  content: `${buyerCompany.companyName} sent you a negotiation offer`,
  relatedId: negotiation._id
   });

    res.status(201).json({
      message: "Negotiation request sent successfully",
      negotiation
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};
// Get negotiations received by the seller
export const getReceivedNegotiations = async (req, res) => {
  try {
    const negotiations = await Negotiation.find({
      seller: req.user.id
    })
      .populate("product", "name price quantity")
      .populate("buyerCompany", "companyName sector")
      .populate("buyer", "name email")
      .sort({ createdAt: -1 });

    res.status(200).json(negotiations);

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};
// Get negotiations sent by the buyer
export const getSentNegotiations = async (req, res) => {
  try {
    const negotiations = await Negotiation.find({
      buyer: req.user.id
    })
      .populate("product", "name price quantity")
      .populate("sellerCompany", "companyName sector")
      .populate("seller", "name email")
      .sort({ createdAt: -1 });

    res.status(200).json(negotiations);

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};
// Accept a negotiation
export const acceptNegotiation = async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        message: "Invalid negotiation ID"
      });
    }

    const negotiation = await Negotiation.findOneAndUpdate(
      {
        _id: req.params.id,
        seller: req.user.id,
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

    res.status(200).json({
      message: "Negotiation accepted successfully",
      negotiation
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};
// Reject a negotiation
export const rejectNegotiation = async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        message: "Invalid negotiation ID"
      });
    }

    const negotiation = await Negotiation.findOneAndUpdate(
      {
        _id: req.params.id,
        seller: req.user.id,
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

    res.status(200).json({
      message: "Negotiation rejected successfully",
      negotiation
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};
// Make a counteroffer
export const makeCounterOffer = async (req, res) => {
  try {
    const {
      counterOfferPrice,
      counterOfferQuantity,
      counterOfferMessage
    } = req.body;

    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        message: "Invalid negotiation ID"
      });
    }

    if (
      counterOfferPrice === undefined ||
      !Number.isFinite(Number(counterOfferPrice)) ||
      Number(counterOfferPrice) < 0 ||
      !Number.isInteger(Number(counterOfferQuantity)) ||
      Number(counterOfferQuantity) < 1
    ) {
      return res.status(400).json({
        message: "Invalid counteroffer price or quantity"
      });
    }

    const negotiation = await Negotiation.findOneAndUpdate(
      {
        _id: req.params.id,
        seller: req.user.id,
        status: "pending"
      },
      {
        counterOfferPrice: Number(counterOfferPrice),
        counterOfferQuantity: Number(counterOfferQuantity),
        counterOfferMessage: counterOfferMessage || "",
        status: "countered"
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
  content: "The seller has sent you a counteroffer",
  relatedId: negotiation._id
});

    res.status(200).json({
      message: "Counteroffer sent successfully",
      negotiation
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};
// Buyer accepts a counteroffer
export const acceptCounterOffer = async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        message: "Invalid negotiation ID"
      });
    }

    const negotiation = await Negotiation.findOneAndUpdate(
      {
        _id: req.params.id,
        buyer: req.user.id,
        status: "countered"
      },
      {
        status: "accepted"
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

    res.status(200).json({
      message: "Counteroffer accepted successfully",
      negotiation
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};
// Buyer rejects a counteroffer
export const rejectCounterOffer = async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        message: "Invalid negotiation ID"
      });
    }

    const negotiation = await Negotiation.findOneAndUpdate(
      {
        _id: req.params.id,
        buyer: req.user.id,
        status: "countered"
      },
      {
        status: "rejected"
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

    res.status(200).json({
      message: "Counteroffer rejected successfully",
      negotiation
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};