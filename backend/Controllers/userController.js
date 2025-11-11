import db from "../config/db.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import nodemailer from "nodemailer";

// Register User
export const registerUser = async (req, res) => {
  const { full_name, email, password } = req.body;
  
  try {
    if (!full_name || !email || !password) {
      return res.status(400).json({ message: 'All fields are required' });
    }
    
    // Check if user already exists
    const existingUser = await db('users').where({ email }).first();
    if (existingUser) {
      return res.status(400).json({ message: 'User already exists' });
    }
    
    const hashedPassword = await bcrypt.hash(password, 10);
    const [userId] = await db('users').insert({
      full_name,
      email,
      password: hashedPassword
    });
    
    return res.status(201).json({ message: 'User registered successfully', userId });
  } catch (err) {
    console.error('Register error:', err);
    return res.status(500).json({ message: 'Registration failed' });
  }
};

// Login User
export const loginUser = async (req, res) => {
  const { email, password } = req.body;
  
  try {
    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required' });
    }
    
    const user = await db('users').where({ email }).first();
    if (!user) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }
    
    const isValid = await bcrypt.compare(password, user.password);
    if (!isValid) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }
    
    // Update last access
    await db('users').where('id', user.id).update({ last_access: db.fn.now() });
    
    const token = jwt.sign({ userId: user.id }, process.env.JWT_SECRET || 'fallback_secret');
    return res.json({ token, user: { id: user.id, full_name: user.full_name, email: user.email } });
  } catch (err) {
    console.error('Login error:', err);
    return res.status(500).json({ message: 'Login failed' });
  }
};

// Forgot Password
export const forgotPassword = async (req, res) => {
  const { email } = req.body;
  
  try {
    if (!email) {
      return res.status(400).json({ message: 'Email is required' });
    }
    
    const user = await db('users').where({ email }).first();
    if (!user) {
      return res.status(404).json({ message: 'User not found with this email' });
    }
    
    // Generate JWT token with user ID and expiry
    const resetToken = jwt.sign(
      { userId: user.id, email: user.email },
      process.env.JWT_SECRET || 'fallback_secret',
      { expiresIn: '1h' }
    );
    
    // Create transporter
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
      }
    });
    
    // Reset link
    const resetLink = `http://localhost:3000/reset-password/${resetToken}`;
    
    // Email content
    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: email,
      subject: 'Password Reset - StoreMate',
      html: `
        <h2>Password Reset Request</h2>
        <p>Hello ${user.full_name},</p>
        <p>You requested a password reset for your StoreMate account.</p>
        <p>Click the link below to reset your password:</p>
        <a href="${resetLink}" style="background-color: #2e8b57; color: white; padding: 10px 20px; text-decoration: none; border-radius: 5px;">Reset Password</a>
        <p>This link will expire in 1 hour.</p>
        <p>If you didn't request this, please ignore this email.</p>
        <br>
        <p>Best regards,<br>StoreMate Team</p>
      `
    };
    
    // Send email
    await transporter.sendMail(mailOptions);
    
    return res.json({ 
      message: 'Password reset link sent to your email'
    });
  } catch (err) {
    console.error('Forgot password error:', err);
    return res.status(500).json({ message: 'Failed to send reset email' });
  }
};

// Reset Password
export const resetPassword = async (req, res) => {
  const { token } = req.params;
  const { password } = req.body;
  
  try {
    if (!password) {
      return res.status(400).json({ message: 'Password is required' });
    }
    
    // Verify JWT token
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'fallback_secret');
    
    // Find user
    const user = await db('users').where('id', decoded.userId).first();
    
    if (!user) {
      return res.status(400).json({ message: 'User not found' });
    }
    
    // Hash new password
    const hashedPassword = await bcrypt.hash(password, 10);
    
    // Update password
    await db('users').where('id', user.id).update({
      password: hashedPassword
    });
    
    return res.json({ message: 'Password reset successfully' });
  } catch (err) {
    if (err.name === 'TokenExpiredError') {
      return res.status(400).json({ message: 'Reset link has expired' });
    }
    if (err.name === 'JsonWebTokenError') {
      return res.status(400).json({ message: 'Invalid reset link' });
    }
    console.error('Reset password error:', err);
    return res.status(500).json({ message: 'Server error' });
  }
};

// Get all users for admin
export const getAllUsers = async (req, res) => {
  try {
    const users = await db('users')
      .select('id', 'full_name', 'email', 'created_at', 'last_access')
      .orderBy('created_at', 'desc');
    
    return res.status(200).json({ users });
  } catch (err) {
    console.error('Get users error:', err);
    return res.status(500).json({ message: 'Failed to fetch users' });
  }
};