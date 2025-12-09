// src/pages/Landing.js
import React from "react";
import { useNavigate } from "react-router-dom";
import "../App.css";
import "./Landing.css";

export default function Landing() {
  const navigate = useNavigate();

  return (
    <div className="landing-wrapper fade-page">

      {/* ===== HERO SECTION ===== */}
      <section className="landing-hero">
        <h1 className="landing-title">
          Smart & Automated <span className="gradient-text">Timetable Generator</span>
        </h1>

        <p className="landing-subtitle">
          Create conflict-free timetables for departments, lecturers & classrooms  
          — powered by a premium modern interface.
        </p>

        <button className="landing-btn" onClick={() => navigate("/login")}>
          Get Started →
        </button>
      </section>

      {/* ===== FEATURES SECTION ===== */}
      <section className="landing-features">
        <div className="feature-card glass-card fade-slide-up">
          <div className="feature-icon">⚡</div>
          <h3 className="feature-title">Instant Generation</h3>
          <p className="feature-text">
            Auto-build optimized timetables with zero conflicts.
          </p>
        </div>

        <div className="feature-card glass-card fade-slide-up">
          <div className="feature-icon">👨‍🏫</div>
          <h3 className="feature-title">Lecturer Mapping</h3>
          <p className="feature-text">
            Assign lecturers to subjects with workload tracking.
          </p>
        </div>

        <div className="feature-card glass-card fade-slide-up">
          <div className="feature-icon">🏫</div>
          <h3 className="feature-title">Room Optimizer</h3>
          <p className="feature-text">
            Automatically map rooms & labs with capacities.
          </p>
        </div>
      </section>

      {/* ===== FOOTER ===== */}
      <footer className="landing-footer">
        © {new Date().getFullYear()} Timetable Manager — All Rights Reserved
      </footer>

    </div>
  );
}
