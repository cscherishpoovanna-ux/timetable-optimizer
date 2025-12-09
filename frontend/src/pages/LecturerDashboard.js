// src/pages/LecturerDashboard.js
import React from "react";
import "../pages/Dashboard.css";
import { useAuth } from "../context/AuthContext";

export default function LecturerDashboard() {
  const { user } = useAuth();

  const lecturerName = user?.name || "Lecturer";

  return (
    <div className="dashboard-page">

      {/* HEADER */}
      <div className="dash-header">
        <div>
          <h1 className="dash-title">My Teaching Dashboard</h1>
          <p className="dash-subtitle">
            Welcome, {lecturerName}. Here’s your academic overview.
          </p>
        </div>

        <div className="dash-pills">
          <div className="dash-pill-soft">
            <span className="dot-online"></span>Synced
          </div>
          <div className="dash-pill">Teaching Mode</div>
        </div>
      </div>

      {/* STAT CARDS */}
      <div className="dash-stat-row">

        <div className="dash-card">
          <div className="dash-card-accent accent-subj"></div>
          <div className="dash-card-value">5</div>
          <div className="dash-card-label">Allocated Subjects</div>
          <p className="dash-card-desc">
            Subjects you are assigned this semester.
          </p>
        </div>

        <div className="dash-card">
          <div className="dash-card-accent accent-room"></div>
          <div className="dash-card-value">12 hrs</div>
          <div className="dash-card-label">Weekly Load</div>
          <p className="dash-card-desc">
            AI balances your weekly lecture + lab schedule.
          </p>
        </div>

        <div className="dash-card">
          <div className="dash-card-accent accent-dept"></div>
          <div className="dash-card-value">3</div>
          <div className="dash-card-label">Semesters Teaching</div>
          <p className="dash-card-desc">
            Number of semesters where you have assigned classes.
          </p>
        </div>

        <div className="dash-card">
          <div className="dash-card-accent accent-lect"></div>
          <div className="dash-card-value">AI</div>
          <div className="dash-card-label">Optimization</div>
          <p className="dash-card-desc">
            AI prevents timetable clashes & overload.
          </p>
        </div>
      </div>

      {/* UPCOMING CLASSES */}
      <div className="glass-card" style={{ marginTop: 30 }}>
        <div className="dash-card-header">
          <h2>Upcoming Classes</h2>
          <span className="tiny-pill">Today</span>
        </div>

        <div className="upcoming-list">
          <div className="up-item">
            <div>
              <strong>Data Structures</strong> — 3rd Sem
              <p className="small-text">09:00 AM – Room 204</p>
            </div>
            <span className="up-tag lect">Theory</span>
          </div>

          <div className="up-item">
            <div>
              <strong>OOP Lab</strong> — 2nd Sem
              <p className="small-text">11:00 AM – Lab 2</p>
            </div>
            <span className="up-tag lab">Lab</span>
          </div>

          <div className="up-item">
            <div>
              <strong>Algorithms</strong> — 5th Sem
              <p className="small-text">02:00 PM – Room 108</p>
            </div>
            <span className="up-tag lect">Theory</span>
          </div>
        </div>
      </div>

      {/* TEACHING REMINDERS */}
      <div className="glass-card" style={{ marginTop: 24 }}>
        <div className="dash-card-header">
          <h2>Your Tools</h2>
        </div>

        <p className="dash-card-desc">
          • View your timetable in <strong>My Timetable</strong>  
          • Check weekly load adjustments by AI  
          • Coordinate subjects with the admin  
          • Keep track of labs vs lectures  
        </p>
      </div>
    </div>
  );
}
