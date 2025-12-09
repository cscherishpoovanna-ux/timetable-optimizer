// src/pages/AdminDashboard.js (or Dashboard.js if shared)
import React from "react";
import "../pages/Dashboard.css";
import DashboardCharts from "../components/DashboardCharts";
import { useCounts } from "../context/CountsContext";
import { useAuth } from "../context/AuthContext";

export default function AdminDashboard() {
  const { counts } = useCounts();
  const { user } = useAuth();

  const departments = counts?.departments ?? 0;
  const lecturers = counts?.lecturers ?? 0;
  const subjects = counts?.subjects ?? 0;
  const classrooms = counts?.classrooms ?? 0;

  return (
    <div className="dashboard-page">

      {/* HEADER */}
      <div className="dash-header">
        <div>
          <h1 className="dash-title">Dashboard Overview</h1>
          <p className="dash-subtitle">
            Real-time statistics & resource analytics for your institution.
          </p>
        </div>

        <div className="dash-pills">
          <div className="dash-pill-soft">
            <span className="dot-online"></span>System Online
          </div>
          <div className="dash-pill">AI Sync OK</div>
        </div>
      </div>

      {/* STAT CARDS */}
      <div className="dash-stat-row">
        <div className="dash-card">
          <div className="dash-card-accent accent-dept"></div>
          <div className="dash-card-value">{departments}</div>
          <div className="dash-card-label">Departments</div>
          <p className="dash-card-desc">Configured academic departments.</p>
        </div>

        <div className="dash-card">
          <div className="dash-card-accent accent-lect"></div>
          <div className="dash-card-value">{lecturers}</div>
          <div className="dash-card-label">Lecturers</div>
          <p className="dash-card-desc">Active teaching staff members.</p>
        </div>

        <div className="dash-card">
          <div className="dash-card-accent accent-subj"></div>
          <div className="dash-card-value">{subjects}</div>
          <div className="dash-card-label">Subjects</div>
          <p className="dash-card-desc">Theory + lab subjects.</p>
        </div>

        <div className="dash-card">
          <div className="dash-card-accent accent-room"></div>
          <div className="dash-card-value">{classrooms}</div>
          <div className="dash-card-label">Classrooms</div>
          <p className="dash-card-desc">Rooms available for scheduling.</p>
        </div>
      </div>

      {/* CHARTS */}
      <div className="dash-grid">
        <DashboardCharts />
      </div>

      {/* SYSTEM STATUS */}
      <div className="glass-card" style={{ marginTop: 30 }}>
        <div className="dash-card-header">
          <h2>System Status</h2>
          <span className="tiny-pill">LIVE</span>
        </div>

        <p className="dash-card-desc">
          Tracking <strong>{departments}</strong> departments,{" "}
          <strong>{lecturers}</strong> lecturers,{" "}
          <strong>{subjects}</strong> subjects and{" "}
          <strong>{classrooms}</strong> classrooms.
        </p>
      </div>
    </div>
  );
}
