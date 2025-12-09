// src/pages/ForgotPassword.js
import React, { useState } from "react";
import { Link, Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useTheme } from "../context/ThemeContext";
import "./Login.css";

export default function ForgotPassword() {
  const { isAuthenticated } = useAuth();
  const { theme, toggleTheme } = useTheme();

  const [identifier, setIdentifier] = useState("");
  const [submitted, setSubmitted] = useState(false);

  // Redirect logged-in users
  if (isAuthenticated) return <Navigate to="/dashboard" replace />;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!identifier.trim()) return;
    setSubmitted(true);
  };

  return (
    <div className="pro-login-bg">

      {/* DARK MODE TOGGLE */}
      <button className="theme-toggle-btn" onClick={toggleTheme}>
        {theme === "dark" ? "🌞" : "🌙"}
      </button>

      {/* GLOBAL HEADING */}
      <h1 className="pro-app-title">
        AI – <span>Timetable &amp; Resource Optimizer</span>
      </h1>

      {/* FORGOT PASSWORD CARD */}
      <div className="pro-login-card">

        <div className="pro-card-header-row">
          <h2 className="pro-login-title">Reset Password</h2>
          <span className="pro-card-tag">Secure</span>
        </div>

        <p className="pro-auth-note">
          Enter your registered email or username and we will send a password
          reset link if an account exists.
        </p>

        <form onSubmit={handleSubmit} className="pro-login-form">
          
          <label className="pro-label">Email / Username</label>
          <input
            className="pro-input"
            value={identifier}
            onChange={(e) => setIdentifier(e.target.value)}
            placeholder="yourname@college.edu"
          />

          {submitted && (
            <div className="pro-success">
              ✔ If an account exists, a password reset link has been sent.
            </div>
          )}

          <button className="pro-login-btn">Send Reset Link</button>

          <p className="pro-back-link">
            <Link to="/login">← Back to login</Link>
          </p>
        </form>
      </div>
    </div>
  );
}
