import express from "express";

import {
  createOpportunity,
  getAllOpportunities,
  getOpportunityById,
  updateOpportunity,
  deleteOpportunity
} from "../controllers/opportunityController.js";

import protect from "../middleware/authMiddleware.js";

const router = express.Router();

// Create opportunity
router.post("/", protect, createOpportunity);

// Get all opportunities
router.get("/", protect, getAllOpportunities);

// Get opportunity by ID
router.get("/:id", protect, getOpportunityById);

// Update opportunity
router.put("/:id", protect, updateOpportunity);

// Delete opportunity
router.delete("/:id", protect, deleteOpportunity);

export default router;