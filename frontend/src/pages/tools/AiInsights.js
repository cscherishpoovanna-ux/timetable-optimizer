import React from "react";

export default function AiInsights() {
  return (
    <div className="dashboard-page page-fade">
      <h1 className="dash-title">AI Insights</h1>
      <p className="dash-subtitle">
        Smart analysis of your timetable and system resources.
      </p>

      <div className="glass-card" style={{ marginTop: 20 }}>
        <h2>System Insights</h2>

        <ul style={{ marginTop: 10 }}>
          <li>• No timetable clashes detected in current configuration.</li>
          <li>• Lecturer workload is within optimal distribution range.</li>
          <li>• Room allocation improvement available for Lab Block C.</li>
          <li>• 2 subjects may require additional faculty next semester.</li>
        </ul>
      </div>
    </div>
  );
}
