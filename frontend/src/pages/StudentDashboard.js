// src/pages/StudentDashboard.js
import React from "react";
import "../pages/Dashboard.css";
import { useAuth } from "../context/AuthContext";

export default function StudentDashboard() {
  const { user } = useAuth();
  const studentName = user?.name || "Student";

  return (
    <div className="dashboard-page">

      {/* HEADER */}
      <div className="dash-header">
        <div>
          <h1 className="dash-title">My Student Dashboard</h1>
          <p className="dash-subtitle">
            Welcome, {studentName}. Track your timetable, attendance & progress.
          </p>
        </div>

        <div className="dash-pills">
          <div className="dash-pill-soft">
            <span className="dot-online"></span>Synced
          </div>
          <div className="dash-pill">Student Mode</div>
        </div>
      </div>

      {/* STAT CARDS */}
      <div className="dash-stat-row">

        <div className="dash-card">
          <div className="dash-card-accent accent-subj"></div>
          <div className="dash-card-value">6</div>
          <div className="dash-card-label">Subjects</div>
          <p className="dash-card-desc">
            Your active enrolled subjects this semester.
          </p>
        </div>

        <div className="dash-card">
          <div className="dash-card-accent accent-room"></div>
          <div className="dash-card-value">88%</div>
          <div className="dash-card-label">Attendance</div>
          <p className="dash-card-desc">
            Overall attendance across all subjects.
          </p>
        </div>

        <div className="dash-card">
          <div className="dash-card-accent accent-dept"></div>
          <div className="dash-card-value">3.6</div>
          <div className="dash-card-label">GPA</div>
          <p className="dash-card-desc">
            Current semester performance indicator.
          </p>
        </div>

        <div className="dash-card">
          <div className="dash-card-accent accent-lect"></div>
          <div className="dash-card-value">AI</div>
          <div className="dash-card-label">Study Boost</div>
          <p className="dash-card-desc">
            AI recommends study hours based on timetable load.
          </p>
        </div>
      </div>

      {/* TODAY'S CLASSES */}
      <div className="glass-card" style={{ marginTop: 30 }}>
        <div className="dash-card-header">
          <h2>Today's Classes</h2>
          <span className="tiny-pill">LIVE</span>
        </div>

        <div className="upcoming-list">

          <div className="up-item">
            <div>
              <strong>Web Technology</strong> — Theory  
              <p className="small-text">09:00 AM · Room 204</p>
            </div>
            <span className="up-tag lect">Theory</span>
          </div>

          <div className="up-item">
            <div>
              <strong>Data Structures Lab</strong>  
              <p className="small-text">11:00 AM · Lab 3</p>
            </div>
            <span className="up-tag lab">Lab</span>
          </div>

          <div className="up-item">
            <div>
              <strong>Maths–III</strong>  
              <p className="small-text">02:00 PM · Room 110</p>
            </div>
            <span className="up-tag lect">Theory</span>
          </div>

        </div>
      </div>

      {/* UPCOMING EXAMS */}
      <div className="glass-card" style={{ marginTop: 24 }}>
        <div className="dash-card-header">
          <h2>Upcoming Exams</h2>
        </div>

        <div className="upcoming-list">
          <div className="up-item">
            <div>
              <strong>Operating Systems</strong>
              <p className="small-text">January 28 · 10:00 AM</p>
            </div>
            <span className="up-tag lect">Exam</span>
          </div>

          <div className="up-item">
            <div>
              <strong>Computer Networks</strong>
              <p className="small-text">January 31 · 10:00 AM</p>
            </div>
            <span className="up-tag lect">Exam</span>
          </div>
        </div>
      </div>

      {/* PROGRESS SECTION */}
      <div className="glass-card" style={{ marginTop: 24 }}>
        <div className="dash-card-header">
          <h2>Study & Progress</h2>
        </div>

        <p className="dash-card-desc">
          • Track your classes in <strong>My Timetable</strong> <br />
          • Review attendance regularly <br />
          • Use AI study recommendations to improve GPA <br />
          • Check exam schedule often to avoid last-minute stress  
        </p>
      </div>
    </div>
  );
}
