// src/services/services.js

// ----------------------
// Base URLs
// ----------------------

const BASE_URL = "http://localhost:5000/api";
const USER_API = `${BASE_URL}/users`;
const ADMIN_API = `${BASE_URL}/admins`;
const PRODUCT_API = `${BASE_URL}/products`;
const CART_API = `${BASE_URL}/cart`;
const DASHBOARD_API = `${BASE_URL}/dashboard`;
// ----------------------
// User APIs
// ----------------------

// Signup
export const signupUser = async (userData) => {
  try {
    const res = await fetch(`${USER_API}/signup`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(userData),
    });
    const data = await res.json();
    return { ok: res.ok, data };
  } catch (err) {
    console.error("Signup error:", err);
    return { ok: false, data: { message: "Signup failed" } };
  }
};

// Login (User or Admin)
export const loginUser = async (userData) => {
  try {
    // First try user login
    let res = await fetch(`${USER_API}/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(userData),
    });
    let data = await res.json();

    // If user login fails, try admin login
    if (!res.ok && data.message === "Invalid email or password") {
      res = await fetch(`${ADMIN_API}/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(userData),
      });
      data = await res.json();
    }

    return { ok: res.ok, data };
  } catch (err) {
    console.error("Login error:", err);
    return { ok: false, data: { message: "Login failed" } };
  }
};

// Forgot Password
export const forgotPassword = async (email) => {
  try {
    const res = await fetch(`${USER_API}/forgot-password`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email }),
    });
    const data = await res.json();
    return { ok: res.ok, data };
  } catch (err) {
    console.error("Forgot password error:", err);
    return { ok: false, data: { message: "Failed to send reset link" } };
  }
};

// Reset Password
export const resetPassword = async (token, password) => {
  try {
    const res = await fetch(`${USER_API}/reset-password/${token}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    });
    const data = await res.json();
    return { ok: res.ok, data };
  } catch (err) {
    console.error("Reset password error:", err);
    return { ok: false, data: { message: "Password reset failed" } };
  }
};

// Get User Profile
export const getUserProfile = async (token) => {
  try {
    const res = await fetch(`${USER_API}/profile`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    const data = await res.json();
    return { ok: res.ok, data };
  } catch (err) {
    console.error("Get profile error:", err);
    return { ok: false, data: { message: "Failed to fetch profile" } };
  }
};

// ----------------------
// Product APIs
// ----------------------

// Get all products
export const getAllProducts = async () => {
  try {
    const res = await fetch(PRODUCT_API);
    const data = await res.json();
    return { ok: res.ok, data };
  } catch (err) {
    console.error("Get products error:", err);
    return { ok: false, data: { message: "Failed to fetch products" } };
  }
};

// Get product by ID
export const getProductById = async (id) => {
  try {
    const res = await fetch(`${PRODUCT_API}/${id}`);
    const data = await res.json();
    return { ok: res.ok, data };
  } catch (err) {
    console.error("Get product error:", err);
    return { ok: false, data: { message: "Failed to fetch product" } };
  }
};

// Add Product (Admin)
export const addProduct = async (formData) => {
  try {
    const res = await fetch(`${PRODUCT_API}/add`, {
      method: "POST",
      body: formData,
    });
    const data = await res.json();
    return { ok: res.ok, data };
  } catch (err) {
    console.error("Add product error:", err);
    return { ok: false, data: { message: "Failed to add product" } };
  }
};

// Delete Product (Admin)
export const deleteProduct = async (id) => {
  try {
    const res = await fetch(`${PRODUCT_API}/${id}`, {
      method: "DELETE",
    });
    const data = await res.json();
    return { ok: res.ok, data };
  } catch (err) {
    console.error("Delete product error:", err);
    return { ok: false, data: { message: "Failed to delete product" } };
  }
};

// Update Product (Admin)
export const updateProduct = async (id, formData) => {
  try {
    const res = await fetch(`${PRODUCT_API}/${id}`, {
      method: "PUT",
      body: formData,
    });
    const data = await res.json();
    return { ok: res.ok, data };
  } catch (err) {
    console.error("Update product error:", err);
    return { ok: false, data: { message: "Failed to update product" } };
  }
};

// ----------------------
// Cart APIs
// ----------------------
export const addToCart = async (cartData) => {
  try {
    const res = await fetch(`${CART_API}/add`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(cartData),
    });
    const data = await res.json();
    return { ok: res.ok, data };
  } catch (err) {
    console.error("Add to cart error:", err);
    return { ok: false, data: { message: "Failed to add to cart" } };
  }
};

export const getCartItems = async (userId) => {
  try {
    const res = await fetch(`${CART_API}/${userId}`);
    const data = await res.json();
    return { ok: res.ok, data };
  } catch (err) {
    console.error("Get cart error:", err);
    return { ok: false, data: { message: "Failed to fetch cart" } };
  }
};

export const updateCartItem = async (cartId, quantity) => {
  try {
    const res = await fetch(`${CART_API}/${cartId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ quantity }),
    });
    const data = await res.json();
    return { ok: res.ok, data };
  } catch (err) {
    console.error("Update cart error:", err);
    return { ok: false, data: { message: "Failed to update cart" } };
  }
};

export const removeCartItem = async (cartId) => {
  try {
    const res = await fetch(`${CART_API}/${cartId}`, {
      method: "DELETE",
    });
    const data = await res.json();
    return { ok: res.ok, data };
  } catch (err) {
    console.error("Remove cart error:", err);
    return { ok: false, data: { message: "Failed to remove item" } };
  }
};

// ----------------------
// Order APIs
// ----------------------
export const createOrder = async (orderData) => {
  try {
    const res = await fetch(`${BASE_URL}/orders/create`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(orderData),
    });
    const data = await res.json();
    return { ok: res.ok, data };
  } catch (err) {
    console.error("Create order error:", err);
    return { ok: false, data: { message: "Failed to create order" } };
  }
};

export const markCartAsOrdered = async (userId) => {
  try {
    const res = await fetch(`${CART_API}/mark-ordered/${userId}`, {
      method: "PUT",
    });
    const data = await res.json();
    return { ok: res.ok, data };
  } catch (err) {
    console.error("Mark cart as ordered error:", err);
    return { ok: false, data: { message: "Failed to mark cart as ordered" } };
  }
};

export const clearCart = async (userId) => {
  try {
    const res = await fetch(`${CART_API}/clear/${userId}`, {
      method: "DELETE",
    });
    const data = await res.json();
    return { ok: res.ok, data };
  } catch (err) {
    console.error("Clear cart error:", err);
    return { ok: false, data: { message: "Failed to clear cart" } };
  }
};

export const getAllOrders = async () => {
  try {
    const res = await fetch(`${BASE_URL}/orders`);
    const data = await res.json();
    return { ok: res.ok, data };
  } catch (err) {
    console.error("Get orders error:", err);
    return { ok: false, data: { message: "Failed to fetch orders" } };
  }
};

export const getOrderDetails = async (orderId) => {
  try {
    const res = await fetch(`${BASE_URL}/orders/${orderId}`);
    const data = await res.json();
    return { ok: res.ok, data };
  } catch (err) {
    console.error("Get order details error:", err);
    return { ok: false, data: { message: "Failed to fetch order details" } };
  }
};

export const getUserOrders = async (userId) => {
  try {
    const res = await fetch(`${BASE_URL}/orders/user/${userId}`);
    const data = await res.json();
    return { ok: res.ok, data };
  } catch (err) {
    console.error("Get user orders error:", err);
    return { ok: false, data: { message: "Failed to fetch user orders" } };
  }
};

// ----------------------
// User Management APIs
// ----------------------
export const getAllUsers = async () => {
  try {
    const res = await fetch(`${USER_API}/all`);
    const data = await res.json();
    return { ok: res.ok, data };
  } catch (err) {
    console.error("Get users error:", err);
    return { ok: false, data: { message: "Failed to fetch users" } };
  }
};

// ----------------------
// Admin Management APIs
// ----------------------
export const addAdmin = async (adminData) => {
  try {
    const res = await fetch(`${ADMIN_API}/add`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(adminData),
    });
    const data = await res.json();
    return { ok: res.ok, data };
  } catch (err) {
    console.error("Add admin error:", err);
    return { ok: false, data: { message: "Failed to add admin" } };
  }
};

export const getAllAdmins = async () => {
  try {
    const res = await fetch(`${ADMIN_API}/all`);
    const data = await res.json();
    return { ok: res.ok, data };
  } catch (err) {
    console.error("Get admins error:", err);
    return { ok: false, data: { message: "Failed to fetch admins" } };
  }
};

export const updateAdmin = async (id, adminData) => {
  try {
    const res = await fetch(`${ADMIN_API}/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(adminData),
    });
    const data = await res.json();
    return { ok: res.ok, data };
  } catch (err) {
    console.error("Update admin error:", err);
    return { ok: false, data: { message: "Failed to update admin" } };
  }
};

export const deleteAdmin = async (id) => {
  try {
    const res = await fetch(`${ADMIN_API}/${id}`, {
      method: "DELETE",
    });
    const data = await res.json();
    return { ok: res.ok, data };
  } catch (err) {
    console.error("Delete admin error:", err);
    return { ok: false, data: { message: "Failed to delete admin" } };
  }
};

// ----------------------
// Dashboard APIs
// ----------------------
export const getDashboardStats = async () => {
  try {
    const res = await fetch(`${DASHBOARD_API}/stats`);
    const data = await res.json();
    return { ok: res.ok, data };
  } catch (err) {
    console.error("Get dashboard stats error:", err);
    return { ok: false, data: { message: "Failed to fetch dashboard stats" } };
  }
};

export const getLowStockProducts = async () => {
  try {
    const res = await fetch(`${DASHBOARD_API}/low-stock`);
    const data = await res.json();
    return { ok: res.ok, data };
  } catch (err) {
    console.error("Get low stock products error:", err);
    return { ok: false, data: { message: "Failed to fetch low stock products" } };
  }
};

// ----------------------
// Contact APIs
// ----------------------
export const sendContactMessage = async (contactData) => {
  try {
    const res = await fetch(`${BASE_URL}/contact/send`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(contactData),
    });
    const data = await res.json();
    return { ok: res.ok, data };
  } catch (err) {
    console.error("Send contact message error:", err);
    return { ok: false, data: { message: "Failed to send message" } };
  }
};