import Opportunity from "../models/Opportunity.js";
import Company from "../models/Company.js";

// CREATE OPPORTUNITY
export const createOpportunity = async (req, res) => {
  try {
    const {
      title,
      category,
      description,
      location,
      budget
    } = req.body;

    // Check required fields
    if (!title || !category || !description || !location) {
      return res.status(400).json({
        message: "Please fill in all required fields."
      });
    }

    // Find the user's company
    const company = await Company.findOne({
      owner: req.user.id
    });

    if (!company) {
      return res.status(404).json({
        message: "You must create a company profile first."
      });
    }

    // Create opportunity
    const opportunity = await Opportunity.create({
      title,
      category,
      description,
      location,
      budget: budget || 0,
      company: company._id,
      owner: req.user.id
    });

    res.status(201).json({
      message: "Opportunity created successfully!",
      opportunity
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};


// GET ALL OPPORTUNITIES + SEARCH + FILTER
export const getAllOpportunities = async (req, res) => {
  try {
    const { search, category, location } = req.query;

    let filter = {};

    // Search by title or description
    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: "i" } },
        { description: { $regex: search, $options: "i" } }
      ];
    }

    // Filter by category
    if (category) {
      filter.category = {
        $regex: category,
        $options: "i"
      };
    }

    // Filter by location
    if (location) {
      filter.location = {
        $regex: location,
        $options: "i"
      };
    }

    const opportunities = await Opportunity.find(filter)
      .populate("company", "companyName sector")
      .sort({ createdAt: -1 });

    res.status(200).json({
      count: opportunities.length,
      opportunities
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};


// GET OPPORTUNITY BY ID
export const getOpportunityById = async (req, res) => {
  try {
    const opportunity = await Opportunity.findById(req.params.id)
      .populate("company", "companyName sector website");

    if (!opportunity) {
      return res.status(404).json({
        message: "Opportunity not found."
      });
    }

    res.status(200).json(opportunity);

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};


// UPDATE OPPORTUNITY (OWNER ONLY)
export const updateOpportunity = async (req, res) => {
  try {
    const allowedFields = [
      "title",
      "category",
      "description",
      "location",
      "budget",
      "status"
    ];

    const updates = {};

    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) {
        updates[field] = req.body[field];
      }
    });

    const opportunity = await Opportunity.findOneAndUpdate(
      {
        _id: req.params.id,
        owner: req.user.id
      },
      updates,
      {
        new: true,
        runValidators: true
      }
    );

    if (!opportunity) {
      return res.status(404).json({
        message: "Opportunity not found or you are not the owner."
      });
    }

    res.status(200).json({
      message: "Opportunity updated successfully!",
      opportunity
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};


// DELETE OPPORTUNITY (OWNER ONLY)
export const deleteOpportunity = async (req, res) => {
  try {
    const opportunity = await Opportunity.findOneAndDelete({
      _id: req.params.id,
      owner: req.user.id
    });

    if (!opportunity) {
      return res.status(404).json({
        message: "Opportunity not found or you are not the owner."
      });
    }

    res.status(200).json({
      message: "Opportunity deleted successfully!"
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};