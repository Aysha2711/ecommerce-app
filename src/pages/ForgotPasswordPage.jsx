import React, { useState } from "react";
import { Link } from "react-router-dom";
import "../styles/ForgotPasswordPage.css";
import logo from "../assets/logo.png";
import { forgotPassword } from "../services/services";

const ForgotPasswordPage = () => {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleForgotPassword = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    const result = await forgotPassword(email);

    if (result.ok) {
      setMessage(result.data.message || "Reset link sent successfully!");
    } else {
      setMessage(result.data.message || "Failed to send reset link");
    }

    setLoading(false);
  };

  return (
    <div className="forgot-page">
      <div className="forgot-card">
        <img src={logo} alt="Store Mate Logo" className="forgot-logo" />
        <h2 className="forgot-title">Forgot Password?</h2>
        <p className="forgot-subtitle">
          Enter your registered email to reset your password
        </p>

        <form className="forgot-form" onSubmit={handleForgotPassword}>
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <button type="submit" className="forgot-btn" disabled={loading}>
            {loading ? "Sending..." : "Send Reset Link"}
          </button>
        </form>

        {message && (
          <p
            className={`forgot-message ${
              message.toLowerCase().includes("failed") ? "error" : "success"
            }`}
          >
            {message}
          </p>
        )}

        <p className="back-to-login">
          Remember your password? <Link to="/login">Sign In</Link>
        </p>
      </div>
    </div>
  );
};

export default ForgotPasswordPage;
