import Product from "../models/Product.js";
import Company from "../models/Company.js";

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

    // Check required fields
    if (
      !name ||
      !category ||
      !description ||
      price === undefined ||
      quantity === undefined ||
      !location
    ) {
      return res.status(400).json({
        message: "Please fill in all required fields."
      });
    }

    // Validate price and quantity
    if (
      !Number.isFinite(Number(price)) ||
      !Number.isFinite(Number(quantity)) ||
      Number(price) < 0 ||
      Number(quantity) < 0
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
      name,
      category,
      description,
      price: Number(price),
      quantity: Number(quantity),
      location,
      status: Number(quantity) > 0 ? "available" : "out_of_stock",
      company: company._id,
      owner: req.user.id
    });

    res.status(201).json({
      message: "Product created successfully!",
      product
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};


// GET ALL PRODUCTS + SEARCH + FILTER
export const getAllProducts = async (req, res) => {
  try {
    const { search, category, location } = req.query;

    const filter = {};

    if (search) {
      const safeSearch = search.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

      filter.$or = [
        { name: { $regex: safeSearch, $options: "i" } },
        { description: { $regex: safeSearch, $options: "i" } }
      ];
    }

    if (category) {
      filter.category = {
        $regex: category,
        $options: "i"
      };
    }

    if (location) {
      filter.location = {
        $regex: location,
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
    res.status(500).json({
      message: error.message
    });
  }
};


// GET PRODUCT BY ID
export const getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id)
      .populate("company", "companyName sector website");

    if (!product) {
      return res.status(404).json({
        message: "Product not found."
      });
    }

    res.status(200).json(product);

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};


// UPDATE PRODUCT (OWNER ONLY)
export const updateProduct = async (req, res) => {
  try {
    const allowedFields = [
      "name",
      "category",
      "description",
      "price",
      "quantity",
      "location"
    ];

    const updates = {};

    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) {
        updates[field] = req.body[field];
      }
    });

    if (
      updates.price !== undefined &&
      (!Number.isFinite(Number(updates.price)) || Number(updates.price) < 0)
    ) {
      return res.status(400).json({
        message: "Price must be a valid non-negative number."
      });
    }

    if (
      updates.quantity !== undefined &&
      (!Number.isFinite(Number(updates.quantity)) || Number(updates.quantity) < 0)
    ) {
      return res.status(400).json({
        message: "Quantity must be a valid non-negative number."
      });
    }

    if (updates.price !== undefined) {
      updates.price = Number(updates.price);
    }

    if (updates.quantity !== undefined) {
      updates.quantity = Number(updates.quantity);
    }

    // Automatically update stock status
    if (updates.quantity !== undefined) {
      updates.status = updates.quantity > 0 ? "available" : "out_of_stock";
    }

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
    res.status(500).json({
      message: error.message
    });
  }
};


// DELETE PRODUCT (OWNER ONLY)
export const deleteProduct = async (req, res) => {
  try {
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
    res.status(500).json({
      message: error.message
    });
  }
};