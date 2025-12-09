// src/pages/Settings.js
import React, { useState, useEffect } from "react";
import "../App.css";
import { useAuth } from "../context/AuthContext";

export default function Settings() {
  const { user, updateUserProfile } = useAuth();
  const [form, setForm] = useState({
    name: "",
    email: "",
  });
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (user) {
      setForm({
        name: user.name || "",
        email: user.email || "",
      });
    }
  }, [user]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSaved(false);

    updateUserProfile({
      name: form.name.trim() || user.name,
      email: form.email.trim() || user.email,
    });

    setSaved(true);
    setTimeout(() => setSaved(false), 1800);
  };

  if (!user) {
    return (
      <div className="page-content fade-page">
        <h1 className="page-title">Settings</h1>
        <p>Please log in to edit your profile.</p>
      </div>
    );
  }

  return (
    <div className="page-content fade-page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Profile & Settings</h1>
          <p className="page-subtitle">
            Manage your account details for the AI Timetable & Resource
            Optimizer.
          </p>
        </div>
      </div>

      <div className="glass-card fade-slide-up" style={{ maxWidth: 520 }}>
        <h3 className="section-title">Profile</h3>

        <form className="form-grid" onSubmit={handleSubmit}>
          <div>
            <label className="input-label">Display name</label>
            <input
              className="input-box"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="Your name"
            />
          </div>

          <div>
            <label className="input-label">Email</label>
            <input
              className="input-box"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              placeholder="you@college.edu"
            />
          </div>

          <div>
            <label className="input-label">Role</label>
            <div className="pill pill-soft">
              {user.role === "admin" ? "Administrator" : "Lecturer"}
            </div>
          </div>

          <div className="form-actions">
            <button className="primary-btn">Save changes</button>
          </div>

          {saved && (
            <div style={{ marginTop: 8, fontSize: 13, color: "#16a34a" }}>
              ✔ Profile updated
            </div>
          )}
        </form>
      </div>
    </div>
  );
}
