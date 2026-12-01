import express from "express";

import {
  createProduct,
  getAllProducts,
  getProductById,
  updateProduct,
  deleteProduct
} from "../controllers/productController.js";

import protect from "../middleware/authMiddleware.js";

const router = express.Router();

// Create product
router.post("/", protect, createProduct);

// Get all products
router.get("/", protect, getAllProducts);

// Get product by ID
router.get("/:id", protect, getProductById);

// Update product
router.put("/:id", protect, updateProduct);

// Delete product
router.delete("/:id", protect, deleteProduct);

export default router;