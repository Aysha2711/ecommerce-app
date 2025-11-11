import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../styles/SignupPage.css";
import logo from "../assets/logo.png";
import { signupUser } from "../services/services";

const SignupPage = () => {
  const [formData, setFormData] = useState({ full_name: "", email: "", password: "" });
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const result = await signupUser(formData);

    if (result.ok) {
      setMessage("Signup successful!");
      setTimeout(() => navigate("/"), 1500);
    } else {
      setMessage(result.data.message || "Signup failed! Try again.");
    }
  };

  return (
    <div className="signup-page">
      <div className="signup-card">
        <img src={logo} alt="Store Mate Logo" className="signup-logo" />
        <h2 className="signup-title">Create Account</h2>
        <p className="signup-subtitle">Sign up to start shopping</p>

        <form className="signup-form" onSubmit={handleSubmit}>
          <input type="text" name="full_name" placeholder="Full Name" onChange={handleChange} />
          <input type="email" name="email" placeholder="Email" onChange={handleChange} />
          <input type="password" name="password" placeholder="Password" onChange={handleChange} />
          <button type="submit" className="signup-btn">Sign Up</button>
        </form>

        {message && <p style={{ color: "#2a7a33", marginTop: "10px" }}>{message}</p>}

        <p className="signin-text">
          Already have an account? <Link to="/login">Sign In</Link>
        </p>
      </div>
    </div>
  );
};

export default SignupPage;
