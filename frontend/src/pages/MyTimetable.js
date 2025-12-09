import React from "react";
import "../App.css";

export default function MyTimetable() {
  return (
    <div className="page-content fade-page">
      <h1 className="page-title">My Timetable</h1>
      <p className="page-subtitle">
        View your personalized schedule optimized by the AI engine.
      </p>

      <div className="glass-card fade-slide-up" style={{ marginTop: 20 }}>
        <h3 className="section-title">Weekly Schedule</h3>

        <div className="empty-state" style={{ padding: 40 }}>
          <p style={{ fontSize: "15px", opacity: 0.8 }}>
            Your timetable hasn’t been generated yet.
          </p>
          <p style={{ fontSize: "13px", opacity: 0.6 }}>
            Once the admin creates the master timetable, it will appear here.
          </p>
        </div>
      </div>
    </div>
  );
}
