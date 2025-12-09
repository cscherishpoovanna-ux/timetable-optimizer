// src/components/Topbar.js
import React, { useState } from "react";
import { useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useTheme } from "../context/ThemeContext";
import SettingsModal from "./modals/SettingsModal";

import "./Topbar.css";

/* --------------------------------------
   Dynamic Title Mapping
-------------------------------------- */
function getPageTitle(path) {
  if (path.includes("dashboard/admin")) return "Admin Dashboard";
  if (path.includes("dashboard/lecturer")) return "Lecturer Dashboard";
  if (path.includes("dashboard/student")) return "Student Dashboard";
  if (path.startsWith("/departments")) return "Departments";
  if (path.startsWith("/lecturers")) return "Lecturers";
  if (path.startsWith("/subjects")) return "Subjects";
  if (path.startsWith("/classrooms")) return "Classrooms";
  if (path.startsWith("/generate")) return "AI Timetable Generator";
  if (path.startsWith("/calendar")) return "Calendar";
  if (path.startsWith("/tools/ai-insights")) return "AI Insights";
  if (path.startsWith("/tools/search")) return "Search Tool";
  if (path.startsWith("/tools/export")) return "Export Center";
  if (path.startsWith("/tools/notifications")) return "Notifications";
  if (path.startsWith("/tools/help")) return "Help Center";
  if (path.startsWith("/settings")) return "Profile Settings";

  return "Dashboard";
}

export default function Topbar() {
  const location = useLocation();
  const { user, role } = useAuth();
  const { theme, style, toggleTheme } = useTheme();
  const [showSettings, setShowSettings] = useState(false);

  const title = getPageTitle(location.pathname);

  const roleLabel =
    role === "admin"
      ? "ADMIN"
      : role === "lecturer"
      ? "LECTURER"
      : "STUDENT";

  const styleLabel =
    style === "glass"
      ? "Glass UI"
      : style === "neon"
      ? "Cyber Neon"
      : style === "white"
      ? "Minimal White"
      : style === "dark"
      ? "Dark Mode"
      : "Default";

  return (
    <>
      <header className="topbar-premium">
        
        {/* LEFT AREA */}
        <div className="topbar-left">
          <div className="topbar-title-row">
            <h1 className="topbar-heading">{title}</h1>
            <span className="topbar-role-pill">{roleLabel}</span>
          </div>

          <p className="topbar-subtext">
            Logged in as{" "}
            <span className="highlight-text">
              {user?.displayName || user?.name || "User"}
            </span>
          </p>
        </div>

        {/* RIGHT AREA */}
        <div className="topbar-right">

          {/* Theme Toggle */}
          <button className="topbar-chip" onClick={toggleTheme}>
            {theme === "dark" ? "🌙 Dark Mode" : "🌞 Light Mode"}
          </button>

          {/* Style Indicator */}
          <div className="topbar-chip secondary">
            🎨 {styleLabel}
          </div>

          {/* Settings */}
          <button
            className="topbar-settings-btn"
            onClick={() => setShowSettings(true)}
          >
            ⚙ Settings
          </button>

          {/* Avatar */}
          <div className="topbar-avatar">
            {user?.photo ? (
              <img src={user.photo} alt="avatar" />
            ) : (
              <span>{(user?.name || "U")[0]}</span>
            )}
          </div>
        </div>
      </header>

      {/* SETTINGS MODAL */}
      {showSettings && (
        <SettingsModal onClose={() => setShowSettings(false)} />
      )}
    </>
  );
}
