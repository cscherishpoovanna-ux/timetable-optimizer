// src/pages/Login.js
import React, { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { useTheme } from "../context/ThemeContext";
import PasswordResetModal from "../components/auth/PasswordResetModal";
import LoginAssistant from "../components/auth/LoginAssistant";

import Lottie from "lottie-react";
import loginAnimation from "../assets/login-animation.json";

import "./Login.css";

export default function Login() {
  const { isAuthenticated, login, user } = useAuth();
  const { theme, toggleTheme } = useTheme();

  const [form, setForm] = useState({
    user: "",
    password: "",
    remember: false,
  });
  const [error, setError] = useState("");
  const [showResetModal, setShowResetModal] = useState(false);
  const [showAssistant, setShowAssistant] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Load saved username once
  useEffect(() => {
    const saved = localStorage.getItem("remember_username");
    if (saved) {
      setForm((p) => ({ ...p, user: saved, remember: true }));
    }
  }, []);

  // Safe redirect after login
  useEffect(() => {
    if (isAuthenticated && user?.role) {
      if (user.role === "admin") window.location.href = "/dashboard/admin";
      if (user.role === "lecturer") window.location.href = "/dashboard/lecturer";
      if (user.role === "student") window.location.href = "/dashboard/student";
    }
  }, [isAuthenticated, user]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setIsSubmitting(true);

    const res = await login(form.user.trim(), form.password.trim());

    if (!res.success) {
      setError(res.message || "Invalid login details");
      setIsSubmitting(false);
      return;
    }

    if (form.remember) {
      localStorage.setItem("remember_username", form.user.trim());
    } else {
      localStorage.removeItem("remember_username");
    }
  };

  return (
    <div
      className={`pro-login-root ${
        theme === "dark" ? "dark-theme" : "light-theme"
      }`}
    >
      {/* Floating gradients */}
      <div className="pro-gradient pro-gradient-1" />
      <div className="pro-gradient pro-gradient-2" />
      <div className="pro-gradient pro-gradient-3" />

      {/* Theme toggle */}
      <button className="theme-toggle-btn" onClick={toggleTheme}>
        {theme === "dark" ? "🌞" : "🌙"}
      </button>

      <div className="pro-login-layout">
        {/* LEFT – hero text + Lottie */}
        <div className="pro-hero">
          <h1 className="pro-app-title">
            AI – <span>Timetable &amp; Resource Optimizer</span>
          </h1>

          <p className="pro-hero-sub">
            A calm, distraction-free academic portal. Secure access for{" "}
            <strong>Admins</strong>, <strong>Lecturers</strong>, and{" "}
            <strong>Students</strong>.
          </p>

          <ul className="pro-hero-list">
            <li>• Smart conflict-free timetables</li>
            <li>• Real-time resource visibility</li>
            <li>• Single login for every role</li>
          </ul>

          <div className="pro-lottie-wrapper">
            <Lottie
              animationData={loginAnimation}
              loop
              className="pro-lottie"
            />
          </div>
        </div>

        {/* RIGHT – glassmorphic login card */}
        <div className="pro-card-wrapper">
          <div className="pro-glass-card">
            <div className="pro-logo-row">
              <div className="pro-logo-symbol">AI</div>
              <div className="pro-logo-text">
                <div className="pro-logo-main">Your Institution</div>
                <div className="pro-logo-sub">Academic Portal</div>
              </div>
            </div>

            <h2 className="pro-login-title">Welcome back</h2>
            <p className="pro-login-subtitle">Sign in to continue</p>

            <form onSubmit={handleSubmit} className="pro-login-form">
              <label className="pro-label">Username</label>
              <input
                className="pro-input"
                value={form.user}
                onChange={(e) =>
                  setForm({ ...form, user: e.target.value })
                }
                placeholder="lecturer / admin / student"
                autoComplete="username"
              />

              <label className="pro-label">Password</label>
              <input
                type="password"
                className="pro-input"
                value={form.password}
                onChange={(e) =>
                  setForm({ ...form, password: e.target.value })
                }
                placeholder="Enter your password"
                autoComplete="current-password"
              />

              <div className="pro-remember">
                <label className="switch">
                  <input
                    type="checkbox"
                    checked={form.remember}
                    onChange={(e) =>
                      setForm({ ...form, remember: e.target.checked })
                    }
                  />
                  <span className="slider"></span>
                </label>
                <span className="remember-text">Remember username</span>
              </div>

              {error && <div className="pro-error">{error}</div>}

              <button
                className="pro-login-btn"
                type="submit"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <span className="login-btn-inner">
                    <span className="login-spinner" />
                    Logging in…
                  </span>
                ) : (
                  "Log in"
                )}
              </button>

              <p className="pro-forgot">
                <button
                  type="button"
                  className="text-link-btn"
                  onClick={() => setShowResetModal(true)}
                >
                  Forgot username or password?
                </button>
              </p>

              <p className="pro-cookie-note">Cookies must be enabled.</p>

              <button
                type="button"
                className="pro-admin-btn premium-admin-btn"
                onClick={() =>
                  (window.location.href = "mailto:admin@college.edu")
                }
              >
                📩 Contact Admin for Access
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* AI Assistant FAB */}
      <button
        className="ai-assistant-fab"
        onClick={() => setShowAssistant(true)}
      >
        🤖
      </button>

      {showResetModal && (
        <PasswordResetModal onClose={() => setShowResetModal(false)} />
      )}

      {showAssistant && (
        <LoginAssistant onClose={() => setShowAssistant(false)} />
      )}
    </div>
  );
}
