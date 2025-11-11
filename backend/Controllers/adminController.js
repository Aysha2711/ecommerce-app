import db from "../config/db.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

/* ================================
   ADMIN LOGIN
================================ */
export const loginAdmin = async (req, res) => {
  const { email, password } = req.body;
  try {
    if (!email || !password) {
      return res.status(400).json({ message: "Email and password are required" });
    }

    const admin = await db("admins").where({ email }).first();
    if (!admin) {
      return res.status(404).json({ message: "Invalid email or password" });
    }

    const match = await bcrypt.compare(password, admin.password);
    if (!match) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    const token = jwt.sign({ id: admin.id, role: "admin" }, process.env.JWT_SECRET || "fallback_secret", { expiresIn: "1d" });
    return res.json({ 
      message: "Admin login successful", 
      token, 
      user: { id: admin.id, full_name: admin.full_name, email: admin.email }, 
      role: "admin" 
    });
  } catch (err) {
    console.error("❌ Admin Login Error:", err);
    return res.status(500).json({ message: "Server error" });
  }
};

/* ================================
   ADD NEW ADMIN
================================ */
export const addAdmin = async (req, res) => {
  try {
    const { full_name, email, password } = req.body;

    if (!full_name || !email || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const existing = await db("admins").where({ email }).first();
    if (existing) {
      return res.status(400).json({ message: "Admin already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const [id] = await db("admins").insert({ full_name, email, password: hashedPassword });

    return res.status(201).json({ message: "Admin added successfully", adminId: id });
  } catch (err) {
    console.error("❌ Add Admin Error:", err);
    return res.status(500).json({ message: "Server error while adding admin" });
  }
};

/* ================================
   GET ALL ADMINS
================================ */
export const getAllAdmins = async (req, res) => {
  try {
    const admins = await db("admins")
      .select('id', 'full_name', 'email', 'created_at')
      .orderBy('created_at', 'desc');
    
    return res.status(200).json({ admins });
  } catch (err) {
    console.error("❌ Get Admins Error:", err);
    return res.status(500).json({ message: "Failed to fetch admins" });
  }
};

/* ================================
   UPDATE ADMIN
================================ */
export const updateAdmin = async (req, res) => {
  try {
    const { id } = req.params;
    const { full_name, email, password } = req.body;

    if (!full_name || !email) {
      return res.status(400).json({ message: "Full name and email are required" });
    }

    // Check if admin exists
    const existingAdmin = await db("admins").where('id', id).first();
    if (!existingAdmin) {
      return res.status(404).json({ message: "Admin not found" });
    }

    const updateData = { full_name, email };
    
    // Only update password if provided
    if (password && password.trim() !== '') {
      updateData.password = await bcrypt.hash(password, 10);
    }

    await db("admins").where('id', id).update(updateData);
    return res.status(200).json({ message: "Admin updated successfully" });
  } catch (err) {
    console.error("❌ Update Admin Error:", err);
    return res.status(500).json({ message: "Failed to update admin" });
  }
};

/* ================================
   DELETE ADMIN
================================ */
export const deleteAdmin = async (req, res) => {
  try {
    const { id } = req.params;
    
    // Check if admin exists
    const existingAdmin = await db("admins").where('id', id).first();
    if (!existingAdmin) {
      return res.status(404).json({ message: "Admin not found" });
    }
    
    const deletedRows = await db("admins").where('id', id).del();
    
    if (deletedRows === 0) {
      return res.status(404).json({ message: "Admin not found" });
    }
    
    return res.status(200).json({ message: "Admin deleted successfully" });
  } catch (err) {
    console.error("❌ Delete Admin Error:", err);
    return res.status(500).json({ message: "Failed to delete admin" });
  }
};
