import React, { useState } from "react";

export default function SearchTool() {
  const [query, setQuery] = useState("");

  return (
    <div className="dashboard-page page-fade">
      <h1 className="dash-title">Global Search</h1>
      <p className="dash-subtitle">Search across all departments, lecturers, subjects, and rooms.</p>

      <div className="glass-card" style={{ marginTop: 20, paddingBottom: 30 }}>
        <input
          className="pro-input"
          placeholder="Search anything... (Lecturers, Subjects, Departments...)"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          style={{ width: "100%" }}
        />

        <p style={{ marginTop: 15, opacity: 0.6 }}>
          Results will appear here…
        </p>
      </div>
    </div>
  );
}
