import Company from "../models/Company.js";
import Product from "../models/Product.js";
import Opportunity from "../models/Opportunity.js";
import Partnership from "../models/Partnership.js";
import Negotiation from "../models/Negotiation.js";

// Get dashboard statistics
export const getDashboardStats = async (req, res) => {
  try {
    // Find user's company
    const company = await Company.findOne({
      owner: req.user.id
    });

    if (!company) {
      return res.status(404).json({
        message: "Create your company profile first."
      });
    }

    // Get all statistics
    const [
      totalProducts,
      availableProducts,
      activeOpportunities,
      pendingPartnerships,
      acceptedPartnerships,
      pendingNegotiations,
      acceptedNegotiations
    ] = await Promise.all([

      Product.countDocuments({
        company: company._id
      }),

      Product.countDocuments({
        company: company._id,
        status: "available"
      }),

      Opportunity.countDocuments({
        company: company._id,
        status: "active"
      }),

      Partnership.countDocuments({
        $or: [
          { senderCompany: company._id },
          { receiverCompany: company._id }
        ],
        status: "pending"
      }),

      Partnership.countDocuments({
        $or: [
          { senderCompany: company._id },
          { receiverCompany: company._id }
        ],
        status: "accepted"
      }),

      Negotiation.countDocuments({
        $or: [
          { buyerCompany: company._id },
          { sellerCompany: company._id }
        ],
        status: "pending"
      }),

      Negotiation.countDocuments({
        $or: [
          { buyerCompany: company._id },
          { sellerCompany: company._id }
        ],
        status: "accepted"
      })

    ]);

    res.status(200).json({
      message: "Dashboard statistics retrieved successfully",

      company: {
        id: company._id,
        name: company.companyName,
        verified: company.verified
      },

      statistics: {
        totalProducts,
        availableProducts,
        activeOpportunities,
        pendingPartnerships,
        acceptedPartnerships,
        pendingNegotiations,
        acceptedNegotiations
      }
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};