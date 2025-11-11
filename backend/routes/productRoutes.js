import express from "express";
import multer from "multer";
import path from "path";
import fs from "fs";
import {
  addProduct,
  getAllProducts,
  getProductById,
  updateProduct,
  deleteProduct,
} from "../Controllers/ProductController.js";

const router = express.Router();

/* ======================================================
   🗂 Ensure Upload Directory Exists
   ====================================================== */
const uploadDir = "uploads";
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

/* ======================================================
   ⚙️ Multer Configuration
   ====================================================== */
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDir); // store inside /uploads
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(null, `${file.fieldname}-${uniqueSuffix}${path.extname(file.originalname)}`);
  },
});

const fileFilter = (req, file, cb) => {
  if (file.mimetype.startsWith("image/")) cb(null, true);
  else cb(new Error("Only image files are allowed"), false);
};

const upload = multer({ storage, fileFilter });

/* ======================================================
   🛒 Product Routes
   ====================================================== */

// ➕ Add Product (Admin)
router.post("/add", upload.array("images", 3), addProduct);

// 📦 Get All Products
router.get("/", getAllProducts);

// 🔍 Get Single Product by ID
router.get("/:id", getProductById);

// ✏️ Update Product
router.put("/:id", upload.array("images", 3), updateProduct);

// ❌ Delete Product (optional admin use)
router.delete("/:id", deleteProduct);



export default router;


