import React, { useState } from "react";
import "../styles/AddAdmin.css";
import { FaCog, FaSignOutAlt } from "react-icons/fa";
import Footer from "../components/Footer";
import AdminSidebar from "../components/adminSidebar";
import { addAdmin } from "../services/services.js";
import { useNavigate } from "react-router";

const AddAdmin = () => {

  const navigate = useNavigate();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      setMessage("Passwords do not match!");
      return;
    }

    const { ok, data } = await addAdmin({ full_name: fullName, email, password });
    if (ok) {
      setMessage("✅ Admin added successfully!");
      setFullName(""); setEmail(""); setPassword(""); setConfirmPassword("");

      setTimeout(() => setMessage(""), 5000); // message disappears after 5s
    } else {
      setMessage(data.message || "Failed to add admin");
    }
  };

  return (
    <>
      <div className="admin-page">
        <AdminSidebar activeItem="Admins" />
        <main className="addadmin-content">
          <header className="admin-header">
            <div className="header-left">
              <h1 className="page-title">Add New Admin</h1>
            </div>
            <div className="header-right">
              <button className="icon-btn"><FaCog /></button>
              <button className="icon-btn" onClick={() => navigate("/")}><FaSignOutAlt /></button>
            </div>
          </header>
          <div className="orders-header">
              <button className="export-btn" onClick={() => navigate('/admin-list')}>All Admins</button>
        </div>

          <div className="addadmin-form-container">
            <h3>Admin Information</h3>
            <form className="addadmin-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Full Name</label>
                <input
                  type="text"
                  placeholder="Enter full name"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label>Email</label>
                <input
                  type="email"
                  placeholder="Enter email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label>Password</label>
                <input
                  type="password"
                  placeholder="Enter password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label>Confirm Password</label>
                <input
                  type="password"
                  placeholder="Re-enter password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                />
              </div>

              <div className="form-buttons">
                <button type="submit" className="save-btn">Save Admin</button>
                <button type="reset" className="cancel-btn" onClick={() => navigate("/admin-list")}>Cancel</button>
              </div>
            </form>

            {/* Success/Error message centered */}
            {message && (
              <div className="message-container">
                <p>{message}</p>
              </div>
            )}
          </div>
        </main>
      </div>

      <Footer />
    </>
  );
};

export default AddAdmin;
