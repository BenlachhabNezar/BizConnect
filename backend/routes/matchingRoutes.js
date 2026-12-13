import express from "express";
import { getRecommendedCompanies } from "../controllers/matchingController.js";
import protect from "../middleware/authMiddleware.js";

const router = express.Router();

// Get recommended companies
router.get("/", protect, getRecommendedCompanies);

export default router;