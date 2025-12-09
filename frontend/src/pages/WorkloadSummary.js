import React from "react";
import "../App.css";

export default function WorkloadSummary() {
  return (
    <div className="page-content fade-page">
      <h1 className="page-title">Workload Summary</h1>
      <p className="page-subtitle">
        Track your teaching hours, lab sessions and subject allocations.
      </p>

      {/* Stats row */}
      <div className="stats-row" style={{ marginTop: 18 }}>
        <div className="stat-card stat-accent-1">
          <div className="stat-label">Weekly Hours</div>
          <div className="stat-number">0</div>
          <div className="stat-caption">Total teaching load</div>
        </div>

        <div className="stat-card stat-accent-2">
          <div className="stat-label">Subjects Handling</div>
          <div className="stat-number">0</div>
          <div className="stat-caption">Theory + lab courses</div>
        </div>

        <div className="stat-card stat-accent-3">
          <div className="stat-label">Lab Hours</div>
          <div className="stat-number">0</div>
          <div className="stat-caption">Weekly laboratory sessions</div>
        </div>
      </div>

      {/* Table placeholder */}
      <div className="glass-card fade-slide-up" style={{ marginTop: 26 }}>
        <h3 className="section-title">Subject Allocations</h3>

        <div className="empty-state" style={{ padding: 32 }}>
          <p style={{ fontSize: 15, opacity: 0.8 }}>
            No workload assigned yet.
          </p>
          <p style={{ fontSize: 13, opacity: 0.6 }}>
            Your assigned subjects and hours will appear here.
          </p>
        </div>
      </div>
    </div>
  );
}
