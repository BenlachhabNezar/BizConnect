import Opportunity from "../models/Opportunity.js";
import Company from "../models/Company.js";

const isValidId = (id) => /^[0-9a-fA-F]{24}$/.test(id);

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
    const requiredFields = [title, category, description, location];

if (
  requiredFields.some(
    (field) => typeof field !== "string" || !field.trim()
  )
) {
  return res.status(400).json({
    message: "Please fill in all required fields with valid text."
  });
}

if (
  budget !== undefined &&
  (!Number.isFinite(Number(budget)) || Number(budget) < 0)
) {
  return res.status(400).json({
    message: "Budget must be a valid non-negative number."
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
  title: title.trim(),
  category: category.trim(),
  description: description.trim(),
  location: location.trim(),
  budget: budget === undefined || budget === "" ? 0 : Number(budget),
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
    const escapeRegex = (value) =>
  value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const safeSearch =
  typeof search === "string" ? escapeRegex(search.trim()) : "";

const safeCategory =
  typeof category === "string" ? escapeRegex(category.trim()) : "";

const safeLocation =
  typeof location === "string" ? escapeRegex(location.trim()) : "";

    let filter = {};

    // Search by title or description
   if (safeSearch) {
  filter.$or = [
    { title: { $regex: safeSearch, $options: "i" } },
    { description: { $regex: safeSearch, $options: "i" } }
  ];
}

if (safeCategory) {
  filter.category = {
    $regex: safeCategory,
    $options: "i"
  };
}

if (safeLocation) {
  filter.location = {
    $regex: safeLocation,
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
    if (!isValidId(req.params.id)) {
  return res.status(400).json({
    message: "Invalid opportunity ID."
  });
}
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
    if (!isValidId(req.params.id)) {
  return res.status(400).json({
    message: "Invalid opportunity ID."
  });
}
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
    if (Object.keys(updates).length === 0) {
  return res.status(400).json({
    message: "No valid fields provided for update."
  });
}

for (const [field, value] of Object.entries(updates)) {
  if (["title", "category", "description", "location"].includes(field)) {
    if (typeof value !== "string" || !value.trim()) {
      return res.status(400).json({
        message: `${field} must contain valid text.`
      });
    }

    updates[field] = value.trim();
  }

  if (field === "budget") {
    if (!Number.isFinite(Number(value)) || Number(value) < 0) {
      return res.status(400).json({
        message: "Budget must be a valid non-negative number."
      });
    }

    updates[field] = Number(value);
  }

  if (field === "status" && !["active", "closed"].includes(value)) {
    return res.status(400).json({
      message: "Invalid opportunity status."
    });
  }
}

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
    if (!isValidId(req.params.id)) {
  return res.status(400).json({
    message: "Invalid opportunity ID."
  });
}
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