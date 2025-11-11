import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { resetPassword } from "../services/services";
import "../styles/ForgotPasswordPage.css"; // reuse styles

export default function ResetPasswordPage() {
  const { token } = useParams();
  const navigate = useNavigate();
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [msg, setMsg] = useState("");
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMsg("");
    setErr("");

    if (password.length < 6) return setErr("Password must be at least 6 characters.");
    if (password !== confirm) return setErr("Passwords do not match.");

    setLoading(true);

    const result = await resetPassword(token, password);

    setLoading(false);

    if (result.ok) {
      setMsg(result.data.message || "Password reset successful!");
      setTimeout(() => navigate("/login"), 1500); // redirect after success
    } else {
      setErr(result.data.message || "Reset failed. Link may be expired.");
    }
  };

  return (
    <div className="forgot-page">
      <div className="forgot-card">
        <h2>Reset Password</h2>
        <p>Enter a new password for your account.</p>

        <form onSubmit={handleSubmit} className="forgot-form">
          <input
            type="password"
            placeholder="New password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Confirm password"
            value={confirm}
            onChange={(e) => setConfirm(e.target.value)}
            required
          />
          <button type="submit" className="forgot-btn" disabled={loading}>
            {loading ? "Resetting..." : "Set New Password"}
          </button>
        </form>

        {msg && <p style={{ color: "green", marginTop: "10px" }}>{msg}</p>}
        {err && <p style={{ color: "red", marginTop: "10px" }}>{err}</p>}
      </div>
    </div>
  );
}
