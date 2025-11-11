import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../styles/LoginPage.css";
import logo from "../assets/logo.png";
import { loginUser } from "../services/services.js";

const LoginPage = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    const { ok, data } = await loginUser({ email, password });

    if (ok) {
      localStorage.setItem("token", data.token);
      localStorage.setItem("userId", data.user.id);
      localStorage.setItem("userName", data.user.full_name);

      // Check if admin email for role-based redirect
      if (email.includes("admin") || email === "admin@storemate.com") {
        navigate("/dashboard"); // Admin Dashboard
      } else {
        navigate("/"); // Normal user homepage
      }
    } else {
      setError(data.message || "Login failed");
    }
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <button className="close-btn" onClick={() => navigate('/')}>&times;</button>
        <img src={logo} alt="Store Mate Logo" className="login-logo" />
        <h2 className="login-title">Welcome Back!</h2>
        <p className="login-subtitle">Login to continue shopping</p>

        <form className="login-form" onSubmit={handleLogin}>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button type="submit" className="login-btn">Sign In</button>
        </form>

        {error && <p style={{ color: "red", marginTop: "10px" }}>{error}</p>}

        <p className="forgot-password">
          <Link to="/forgot-password">Forgot Password?</Link>
        </p>

        <p className="signup-text">
          Don’t have an account? <Link to="/signup">Sign Up</Link>
        </p>
      </div>
    </div>
  );
};

export default LoginPage;
