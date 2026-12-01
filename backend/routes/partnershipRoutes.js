import express from "express";

import {
  createPartnershipRequest,
  getReceivedRequests,
  getSentRequests,
  acceptPartnershipRequest,
  rejectPartnershipRequest,
  cancelPartnershipRequest
} from "../controllers/partnershipController.js";

import protect from "../middleware/authMiddleware.js";

const router = express.Router();

// All routes require authentication
router.use(protect);

// Send a partnership request
router.post("/", createPartnershipRequest);

// Get received requests
router.get("/received", getReceivedRequests);

// Get sent requests
router.get("/sent", getSentRequests);

// Accept a request
router.put("/:id/accept", acceptPartnershipRequest);

// Reject a request
router.put("/:id/reject", rejectPartnershipRequest);

// Cancel a request
router.put("/:id/cancel", cancelPartnershipRequest);

export default router;