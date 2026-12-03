import express from "express";


import {
  createNegotiation,
  getReceivedNegotiations,
  getSentNegotiations,
  acceptNegotiation,
  rejectNegotiation,
  makeCounterOffer,
  acceptCounterOffer,
  rejectCounterOffer
} from "../controllers/negotiationController.js";



import protect from "../middleware/authMiddleware.js";

const router = express.Router();

router.use(protect);

// Create negotiation
router.post("/", createNegotiation);

// Get received negotiations
router.get("/received", getReceivedNegotiations);

// Get sent negotiations
router.get("/sent", getSentNegotiations);

// Accept negotiation
router.put("/:id/accept", acceptNegotiation);

// Reject negotiation
router.put("/:id/reject", rejectNegotiation);

// Make counteroffer
router.put("/:id/counter", makeCounterOffer);

router.put("/:id/accept-counter", acceptCounterOffer);

router.put("/:id/reject-counter", rejectCounterOffer);

export default router;