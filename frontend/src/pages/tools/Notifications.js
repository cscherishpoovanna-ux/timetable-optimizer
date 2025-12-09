import React from "react";

export default function Notifications() {
  return (
    <div className="dashboard-page page-fade">
      <h1 className="dash-title">Notifications</h1>
      <p className="dash-subtitle">System alerts, AI suggestions, and general updates.</p>

      <div className="glass-card" style={{ marginTop: 20 }}>
        <h2>Recent Notifications</h2>

        <ul style={{ marginTop: 10 }}>
          <li>• Your timetable was generated successfully.</li>
          <li>• A new lecturer was added to the CSE department.</li>
          <li>• Classroom A-204 is reserved for Lab Sessions this week.</li>
          <li>• AI detected 2 possible scheduling optimizations.</li>
        </ul>
      </div>
    </div>
  );
}
