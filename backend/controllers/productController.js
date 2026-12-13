
import Product from "../models/Product.js";
import Company from "../models/Company.js";

// Validate MongoDB ID
const isValidId = (id) => /^[0-9a-fA-F]{24}$/.test(id);

// Escape special regex characters
const escapeRegex = (value) =>
  value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

// Validate non-negative numbers
const isValidNumber = (value) => {
  if (
    typeof value !== "number" &&
    typeof value !== "string"
  ) {
    return false;
  }

  if (typeof value === "string" && !value.trim()) {
    return false;
  }

  return Number.isFinite(Number(value)) && Number(value) >= 0;
};

// CREATE PRODUCT
export const createProduct = async (req, res) => {
  try {
    const {
      name,
      category,
      description,
      price,
      quantity,
      location
    } = req.body;

    // Validate required text fields
    const requiredFields = [
      name,
      category,
      description,
      location
    ];

    if (
      requiredFields.some(
        (field) =>
          typeof field !== "string" || !field.trim()
      )
    ) {
      return res.status(400).json({
        message: "Please fill in all required fields with valid text."
      });
    }

    // Validate price and quantity
    if (
      !isValidNumber(price) ||
      !isValidNumber(quantity)
    ) {
      return res.status(400).json({
        message: "Price and quantity must be valid non-negative numbers."
      });
    }

    // Find user's company
    const company = await Company.findOne({
      owner: req.user.id
    });

    if (!company) {
      return res.status(404).json({
        message: "You must create a company profile first."
      });
    }

    // Create product
    const product = await Product.create({
      name: name.trim(),
      category: category.trim(),
      description: description.trim(),
      price: Number(price),
      quantity: Number(quantity),
      location: location.trim(),
      status: Number(quantity) > 0
        ? "available"
        : "out_of_stock",
      company: company._id,
      owner: req.user.id
    });

    res.status(201).json({
      message: "Product created successfully!",
      product
    });

  } catch (error) {
    console.error("Create product error:", error);

    res.status(500).json({
      message: "Server error while creating product."
    });
  }
};


// GET ALL PRODUCTS + SEARCH + FILTER
export const getAllProducts = async (req, res) => {
  try {
    const { search, category, location } = req.query;

    // Validate query parameters
    if (
      [search, category, location].some(
        (value) =>
          value !== undefined &&
          typeof value !== "string"
      )
    ) {
      return res.status(400).json({
        message: "Invalid search or filter parameters."
      });
    }

    const filter = {};

    if (search && search.trim()) {
      const safeSearch = escapeRegex(search.trim());

      filter.$or = [
        { name: { $regex: safeSearch, $options: "i" } },
        { description: { $regex: safeSearch, $options: "i" } }
      ];
    }

    if (category && category.trim()) {
      filter.category = {
        $regex: escapeRegex(category.trim()),
        $options: "i"
      };
    }

    if (location && location.trim()) {
      filter.location = {
        $regex: escapeRegex(location.trim()),
        $options: "i"
      };
    }

    const products = await Product.find(filter)
      .populate("company", "companyName sector")
      .sort({ createdAt: -1 });

    res.status(200).json({
      count: products.length,
      products
    });

  } catch (error) {
    console.error("Get products error:", error);

    res.status(500).json({
      message: "Server error while retrieving products."
    });
  }
};


// GET PRODUCT BY ID
export const getProductById = async (req, res) => {
  try {
    if (!isValidId(req.params.id)) {
      return res.status(400).json({
        message: "Invalid product ID."
      });
    }

    const product = await Product.findById(req.params.id)
      .populate("company", "companyName sector website");

    if (!product) {
      return res.status(404).json({
        message: "Product not found."
      });
    }

    res.status(200).json(product);

  } catch (error) {
    console.error("Get product error:", error);

    res.status(500).json({
      message: "Server error while retrieving product."
    });
  }
};


// UPDATE PRODUCT (OWNER ONLY)
export const updateProduct = async (req, res) => {
  try {
    // Validate product ID
    if (!isValidId(req.params.id)) {
      return res.status(400).json({
        message: "Invalid product ID."
      });
    }

    const allowedFields = [
      "name",
      "category",
      "description",
      "price",
      "quantity",
      "location"
    ];

    const updates = {};

    // Only allow approved fields
    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) {
        updates[field] = req.body[field];
      }
    });

    // Prevent empty updates
    if (Object.keys(updates).length === 0) {
      return res.status(400).json({
        message: "Please provide at least one valid field to update."
      });
    }

    // Validate text fields
    const textFields = [
      "name",
      "category",
      "description",
      "location"
    ];

    for (const field of textFields) {
      if (updates[field] !== undefined) {
        if (
          typeof updates[field] !== "string" ||
          !updates[field].trim()
        ) {
          return res.status(400).json({
            message: `${field} must be valid non-empty text.`
          });
        }

        updates[field] = updates[field].trim();
      }
    }

    // Validate price
    if (updates.price !== undefined) {
      if (!isValidNumber(updates.price)) {
        return res.status(400).json({
          message: "Price must be a valid non-negative number."
        });
      }

      updates.price = Number(updates.price);
    }

    // Validate quantity
    if (updates.quantity !== undefined) {
      if (!isValidNumber(updates.quantity)) {
        return res.status(400).json({
          message: "Quantity must be a valid non-negative number."
        });
      }

      updates.quantity = Number(updates.quantity);

      // Automatically update stock status
      updates.status = updates.quantity > 0
        ? "available"
        : "out_of_stock";
    }

    // Update only if the user owns the product
    const product = await Product.findOneAndUpdate(
      {
        _id: req.params.id,
        owner: req.user.id
      },
      { $set: updates },
      {
        new: true,
        runValidators: true
      }
    );

    if (!product) {
      return res.status(404).json({
        message: "Product not found or you are not the owner."
      });
    }

    res.status(200).json({
      message: "Product updated successfully!",
      product
    });

  } catch (error) {
    console.error("Update product error:", error);

    res.status(500).json({
      message: "Server error while updating product."
    });
  }
};


// DELETE PRODUCT (OWNER ONLY)
export const deleteProduct = async (req, res) => {
  try {
    // Validate product ID
    if (!isValidId(req.params.id)) {
      return res.status(400).json({
        message: "Invalid product ID."
      });
    }

    // Delete only if the user owns the product
    const product = await Product.findOneAndDelete({
      _id: req.params.id,
      owner: req.user.id
    });

    if (!product) {
      return res.status(404).json({
        message: "Product not found or you are not the owner."
      });
    }

    res.status(200).json({
      message: "Product deleted successfully!"
    });

  } catch (error) {
    console.error("Delete product error:", error);

    res.status(500).json({
      message: "Server error while deleting product."
    });
  }
};
