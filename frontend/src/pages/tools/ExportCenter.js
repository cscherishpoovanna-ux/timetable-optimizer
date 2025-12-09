import React from "react";

export default function ExportCenter() {
  return (
    <div className="dashboard-page page-fade">
      <h1 className="dash-title">Export Center</h1>
      <p className="dash-subtitle">Download timetables or data in various formats.</p>

      <div className="glass-card" style={{ marginTop: 20 }}>
        <h2>Export Options</h2>

        <button className="pro-login-btn" style={{ marginTop: 12 }}>
          Export as PDF
        </button>

        <button className="pro-login-btn" style={{ marginTop: 12 }}>
          Export as Image
        </button>

        <button className="pro-login-btn" style={{ marginTop: 12 }}>
          Export as Excel
        </button>
      </div>
    </div>
  );
}
