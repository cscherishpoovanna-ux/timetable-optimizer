// src/components/modals/SettingsModal.js
import React, { useState } from "react";
import "./SettingsModal.css";

import { useTheme } from "../../context/ThemeContext";
import { useAuth } from "../../context/AuthContext";

export default function SettingsModal({ onClose }) {
  const { theme, toggleTheme, style, setStyle } = useTheme();
  const { user, updateUserProfile, logout } = useAuth();

  // LOCAL STATES
  const [displayName, setDisplayName] = useState(user?.displayName || user?.name);
  const [username, setUsername] = useState(user?.username);
  const [email, setEmail] = useState(user?.email);
  const [photo, setPhoto] = useState(user?.photo || null);

  const [extraField, setExtraField] = useState(
    user?.extraField || "" // role-based custom field
  );

  // FILE UPLOAD HANDLER
  const handlePhotoUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      setPhoto(reader.result);

      // Save in Auth Context
      updateUserProfile({ photo: reader.result });
    };
    reader.readAsDataURL(file);
  };

  // SAVE PROFILE CHANGES
  const saveProfile = () => {
    updateUserProfile({
      displayName,
      username,
      email,
      extraField,
    });

    onClose();
  };

  return (
    <div className="settings-backdrop">
      <div className="settings-modal scale-up">

        {/* HEADER */}
        <div className="settings-header">
          <h2>⚙️ Settings</h2>
          <button className="settings-close-btn" onClick={onClose}>
            ✕
          </button>
        </div>

        {/* THEME */}
        <div className="settings-section">
          <h3 className="settings-section-title">
            {theme === "dark" ? "🌙 Dark Mode Active" : "🌞 Light Mode Active"}
          </h3>

          <button className="settings-toggle-btn" onClick={toggleTheme}>
            Switch to {theme === "dark" ? "Light Mode" : "Dark Mode"}
          </button>
        </div>

        {/* DASHBOARD STYLE */}
        <div className="settings-section">
          <h3 className="settings-section-title">Dashboard Style</h3>

          <div className="style-grid">

            {/* Glass */}
            <button
              key="style-glass"
              className={`style-card ${style === "glass" ? "active-style" : ""}`}
              onClick={() => setStyle("glass")}
            >
              <div className="style-preview glass-preview"></div>
              <span>Glass</span>
            </button>

            {/* Neon */}
            <button
              key="style-neon"
              className={`style-card ${style === "neon" ? "active-style" : ""}`}
              onClick={() => setStyle("neon")}
            >
              <div className="style-preview neon-preview"></div>
              <span>Cyber Neon</span>
            </button>

            {/* White */}
            <button
              key="style-white"
              className={`style-card ${style === "white" ? "active-style" : ""}`}
              onClick={() => setStyle("white")}
            >
              <div className="style-preview white-preview"></div>
              <span>Minimal White</span>
            </button>

            {/* Dark */}
            <button
              key="style-dark"
              className={`style-card ${style === "dark" ? "active-style" : ""}`}
              onClick={() => setStyle("dark")}
            >
              <div className="style-preview dark-preview"></div>
              <span>Futuristic Dark</span>
            </button>
          </div>
        </div>

        {/* PROFILE SECTION */}
        <div className="settings-section">
          <h3 className="settings-section-title">Profile</h3>

          {/* PROFILE PHOTO */}
          <div className="profile-photo-row">
            <div className="profile-photo-circle">
              {photo ? (
                <img src={photo} alt="profile" />
              ) : (
                <span>{(displayName || "U")[0]}</span>
              )}
            </div>

            <label className="upload-photo-btn">
              Upload Photo
              <input type="file" accept="image/*" onChange={handlePhotoUpload} />
            </label>
          </div>

          <p className="profile-small-note">JPG/PNG, small size recommended.</p>

          {/* DISPLAY NAME */}
          <label className="modal-label">Display Name</label>
          <input
            className="modal-input"
            value={displayName}
            onChange={(e) => setDisplayName(e.target.value)}
          />

          {/* USERNAME */}
          <label className="modal-label">Username</label>
          <input
            className="modal-input"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />

          {/* EMAIL */}
          <label className="modal-label">Email</label>
          <input
            className="modal-input"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          {/* ROLE-BASED FIELD */}
          {(user?.role === "student" || user?.role === "lecturer") && (
            <>
              <label className="modal-label">
                {user.role === "student" ? "Enrollment Number" : "Faculty Code"}
              </label>

              <input
                className="modal-input"
                value={extraField}
                onChange={(e) => setExtraField(e.target.value)}
              />
            </>
          )}
        </div>

        {/* SAVE + LOGOUT */}
        <div className="profile-actions">
          <button className="save-profile-btn" onClick={saveProfile}>
            💾 Save Changes
          </button>

          <button
            className="logout-btn"
            onClick={() => {
              logout();
              onClose();
            }}
          >
            ⏻ Logout ({user?.username})
          </button>
        </div>

        {/* CLOSE FOOTER */}
        <button className="close-footer-btn" onClick={onClose}>
          Close
        </button>
      </div>
    </div>
  );
}
