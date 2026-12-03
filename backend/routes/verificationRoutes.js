import express from "express";

import {
  submitVerification,
  getMyVerification,
  getAllVerifications,
  reviewVerification
} from "../controllers/verificationController.js";

import protect from "../middleware/authMiddleware.js";
import admin from "../middleware/adminMiddleware.js";

const router = express.Router();

// Company owner routes
router.post("/", protect, submitVerification);
router.get("/my-status", protect, getMyVerification);

// Admin routes
router.get("/", protect, admin, getAllVerifications);
router.put("/:id/review", protect, admin, reviewVerification);

export default router;