import Company from "../models/Company.js";
import Opportunity from "../models/Opportunity.js";

// Get recommended companies
export const getRecommendedCompanies = async (req, res) => {
  try {
    // Get the current user's company
    const myCompany = await Company.findOne({
      owner: req.user.id
    });

    if (!myCompany) {
      return res.status(404).json({
        message: "Create your company profile first."
      });
    }

    // Get other companies
    const companies = await Company.find({
      _id: { $ne: myCompany._id }
    });

    // Get my active opportunities
    const myOpportunities = await Opportunity.find({
      company: myCompany._id,
      status: "active"
    });

    // Calculate compatibility score
    const recommendations = await Promise.all(
      companies.map(async (company) => {
        let score = 0;
        let reasons = [];

        // Same business sector
        if (
          company.sector.toLowerCase() ===
          myCompany.sector.toLowerCase()
        ) {
          score += 40;
          reasons.push("Same business sector");
        }

        // Same country
        if (
          company.country.toLowerCase() ===
          myCompany.country.toLowerCase()
        ) {
          score += 20;
          reasons.push("Same country");
        }

        // Verified company
        if (company.verified) {
          score += 10;
          reasons.push("Verified company");
        }

        // Related opportunities
        const theirOpportunities = await Opportunity.find({
          company: company._id,
          status: "active"
        });

        const myCategories = myOpportunities.map(
          (opportunity) => opportunity.category.toLowerCase()
        );

        const theirCategories = theirOpportunities.map(
          (opportunity) => opportunity.category.toLowerCase()
        );

        const hasMatchingCategory = myCategories.some(
          (category) => theirCategories.includes(category)
        );

        if (hasMatchingCategory) {
          score += 30;
          reasons.push("Matching business opportunities");
        }

        return {
          company,
          matchScore: score,
          reasons
        };
      })
    );

    // Sort from highest score to lowest
    recommendations.sort(
      (a, b) => b.matchScore - a.matchScore
    );

    res.status(200).json({
      count: recommendations.length,
      recommendations
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};