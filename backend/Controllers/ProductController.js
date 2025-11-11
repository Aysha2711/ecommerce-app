import db from "../config/db.js";
import path from "path";
import fs from "fs";

/* ===============================================
   ADD PRODUCT
   =============================================== */
export const addProduct = async (req, res) => {
  try {
    const { name, category, price, stock, description } = req.body;

    // Validate input
    if (!name || !category || !price || !stock || !description) {
      return res.status(400).json({ message: "All fields are required" });
    }

    // Store uploaded image URLs (with /uploads prefix)
    const imagePaths = req.files
      ? req.files.map((file) => `/uploads/${file.filename}`)
      : [];

    const [id] = await db("products").insert({
      name,
      category,
      price,
      stock,
      description,
      images: JSON.stringify(imagePaths), // store as JSON array
    });

    res.status(201).json({
      message: "✅ Product added successfully",
      productId: id,
      images: imagePaths,
    });
  } catch (err) {
    console.error("❌ Add Product Error:", err);
    res.status(500).json({ message: "Server error while adding product" });
  }
};

/* ===============================================
   GET ALL PRODUCTS
   =============================================== */
export const getAllProducts = async (req, res) => {
  try {
    const products = await db("products").select("*");

    const formatted = products.map((p) => ({
      ...p,
      images: JSON.parse(p.images || "[]"),
    }));

    res.json(formatted);
  } catch (err) {
    console.error("❌ Get Products Error:", err);
    res.status(500).json({ message: "Server error while fetching products" });
  }
};

/* ===============================================
   GET PRODUCT BY ID
   =============================================== */
export const getProductById = async (req, res) => {
  try {
    const { id } = req.params;
    const product = await db("products").where({ id }).first();

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    product.images = JSON.parse(product.images || "[]");
    res.json(product);
  } catch (err) {
    console.error("❌ Get Product Error:", err);
    res.status(500).json({ message: "Server error while fetching product" });
  }
};

/* ===============================================
   UPDATE PRODUCT
   =============================================== */
export const updateProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, category, price, stock, description } = req.body;

    // Check if product exists
    const existingProduct = await db("products").where({ id }).first();
    if (!existingProduct) {
      return res.status(404).json({ message: "Product not found" });
    }

    // Handle new images if uploaded
    let imagePaths = JSON.parse(existingProduct.images || "[]");
    if (req.files && req.files.length > 0) {
      const newImagePaths = req.files.map((file) => `/uploads/${file.filename}`);
      imagePaths = [...imagePaths, ...newImagePaths];
    }

    // Update product
    await db("products").where({ id }).update({
      name,
      category,
      price,
      stock,
      description,
      images: JSON.stringify(imagePaths),
    });

    res.json({ message: "✅ Product updated successfully" });
  } catch (err) {
    console.error("❌ Update Product Error:", err);
    res.status(500).json({ message: "Server error while updating product" });
  }
};

/* ===============================================
   DELETE PRODUCT (optional but useful)
   =============================================== */
export const deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const product = await db("products").where({ id }).first();

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    // Remove associated image files
    const images = JSON.parse(product.images || "[]");
    images.forEach((imgPath) => {
      const filePath = path.join(process.cwd(), imgPath.replace("/uploads", "uploads"));
      if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
    });

    await db("products").where({ id }).del();
    res.json({ message: "🗑️ Product deleted successfully" });
  } catch (err) {
    console.error("❌ Delete Product Error:", err);
    res.status(500).json({ message: "Server error while deleting product" });
  }
};
