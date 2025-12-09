import React from "react";

export default function HelpCenter() {
  return (
    <div className="dashboard-page page-fade">
      <h1 className="dash-title">Help Center</h1>
      <p className="dash-subtitle">Learn how to use the system efficiently.</p>

      <div className="glass-card" style={{ marginTop: 20 }}>
        <h2>Getting Started</h2>
        <p>
          This system helps you manage timetables, lecturers, subjects, 
          and classrooms effectively.
        </p>

        <ul style={{ marginTop: 10 }}>
          <li>• Admins manage master data & generate timetables</li>
          <li>• Lecturers track workload & timetable</li>
          <li>• Students view personal schedules</li>
        </ul>
      </div>
    </div>
  );
}
