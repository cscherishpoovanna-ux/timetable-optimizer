// src/pages/Dashboard.js (Premium V2)
import React from "react";
import "../App.css";
import "../pages/Dashboard.css";
import DashboardCharts from "../components/DashboardCharts";
import { useCounts } from "../context/CountsContext";
import { useAuth } from "../context/AuthContext";

export default function Dashboard() {
  const { counts } = useCounts();
  const { user } = useAuth();

  const role = user?.role || "admin";

  const stats = {
    departments: counts?.departments ?? 0,
    lecturers: counts?.lecturers ?? 0,
    subjects: counts?.subjects ?? 0,
    classrooms: counts?.classrooms ?? 0,
  };

  /* =====================================================
     PREMIUM STUDENT DASHBOARD
  ===================================================== */
  if (role === "student") {
    return (
      <div className="dashboard-premium page-fade">
        <h1 className="dash-title">My Student Dashboard</h1>
        <p className="dash-subtitle">
          Welcome {user?.name}, here’s your academic overview.
        </p>

        {/* Student Cards */}
        <div className="premium-card-row">
          <div className="premium-card float-card">
            <div className="icon-bubble blue">📘</div>
            <h3>Your Timetable</h3>
            <p>Check your weekly schedule assigned by your department.</p>
          </div>

          <div className="premium-card float-card">
            <div className="icon-bubble purple">📊</div>
            <h3>Subjects</h3>
            <p>View your enrolled subjects and faculty details.</p>
          </div>

          <div className="premium-card float-card">
            <div className="icon-bubble green">🎯</div>
            <h3>Study Progress</h3>
            <p>AI analytics coming soon.</p>
          </div>
        </div>

        <div className="glass-card">
          <h2>Getting Started</h2>
          <p className="dash-card-desc">
            • View timetable from Sidebar → My Timetable <br />
            • Check messages in Notification Center (Tools) <br />
            • Explore subjects mapped for your semester
          </p>
        </div>
      </div>
    );
  }

  /* =====================================================
     PREMIUM LECTURER DASHBOARD
  ===================================================== */
  if (role === "lecturer") {
    return (
      <div className="dashboard-premium page-fade">
        <h1 className="dash-title">My Teaching Dashboard</h1>
        <p className="dash-subtitle">
          Hello {user?.name}, here’s an overview of your teaching workload.
        </p>

        <div className="premium-card-row">
          <div className="premium-card float-card">
            <div className="icon-bubble blue">📘</div>
            <h3>Your Subjects</h3>
            <p>Configured by admin in the Lecturers page.</p>
          </div>

          <div className="premium-card float-card">
            <div className="icon-bubble pink">⏳</div>
            <h3>Weekly Load</h3>
            <p>AI balances lectures and labs automatically.</p>
          </div>

          <div className="premium-card float-card">
            <div className="icon-bubble yellow">📅</div>
            <h3>Timetable Status</h3>
            <p>Check the Generate page once admin publishes.</p>
          </div>

          <div className="premium-card float-card">
            <div className="icon-bubble green">🤖</div>
            <h3>AI Optimization</h3>
            <p>Reduces clashes and overload.</p>
          </div>
        </div>

        <div className="glass-card">
          <h2>What Can You Do?</h2>
          <p className="dash-card-desc">
            • View generated timetable <br />
            • Track weekly teaching hours <br />
            • Stay synced with admin allocations
          </p>
        </div>
      </div>
    );
  }

  /* =====================================================
     PREMIUM ADMIN DASHBOARD
  ===================================================== */
  return (
    <div className="dashboard-premium page-fade">

      {/* HEADER */}
      <div className="dash-header">
        <div>
          <h1 className="dash-title">Dashboard Overview</h1>
          <p className="dash-subtitle">
            Real-time insight into scheduling resources.
          </p>
        </div>

        <div className="dash-pills">
          <div className="dash-pill dash-pill-soft">
            <span className="dot-online" /> System Healthy
          </div>
          <div className="dash-pill">Auto-Sync Enabled</div>
        </div>
      </div>

      {/* STATISTICS */}
      <div className="premium-card-row">
        <div className="premium-card stat-card float-card">
          <div className="icon-bubble blue">🏛️</div>
          <h3>{stats.departments}</h3>
          <p>Departments</p>
        </div>

        <div className="premium-card stat-card float-card">
          <div className="icon-bubble green">👩‍🏫</div>
          <h3>{stats.lecturers}</h3>
          <p>Lecturers</p>
        </div>

        <div className="premium-card stat-card float-card">
          <div className="icon-bubble purple">📚</div>
          <h3>{stats.subjects}</h3>
          <p>Subjects</p>
        </div>

        <div className="premium-card stat-card float-card">
          <div className="icon-bubble yellow">🏫</div>
          <h3>{stats.classrooms}</h3>
          <p>Classrooms</p>
        </div>
      </div>

      {/* CHARTS SECTION */}
      <div className="glass-card fade-slide-up" style={{ marginTop: 28 }}>
        <h2 className="section-title">Analytics</h2>
        <DashboardCharts />
      </div>

      {/* SYSTEM STATUS */}
      <div className="glass-card fade-slide-up" style={{ marginTop: 28 }}>
        <div className="dash-card-header">
          <h2>System Status</h2>
          <span className="tiny-pill purple">Live</span>
        </div>

        <p className="dash-card-desc">
          Managing <strong>{stats.departments}</strong> departments,{" "}
          <strong>{stats.lecturers}</strong> lecturers,{" "}
          <strong>{stats.subjects}</strong> subjects, and{" "}
          <strong>{stats.classrooms}</strong> classrooms.
        </p>
      </div>
    </div>
  );
}
