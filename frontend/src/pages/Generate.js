// src/pages/Generate.js
import React, { useState } from "react";
import "./Generate.css";
import "../App.css";

export default function Generate() {
  // -------- FORM STATE --------
  const [dept, setDept] = useState("CSE");
  const [sem, setSem] = useState("4");

  // -------- AI OPTIONS --------
  const [avoidMorningFirst, setAvoidMorningFirst] = useState(false);
  const [avoidLastHour, setAvoidLastHour] = useState(false);
  const [compact, setCompact] = useState(true);

  // -------- BACKEND STATES --------
  const [loading, setLoading] = useState(false);
  const [timetable, setTimetable] = useState(null);

  // -------- SLOT STRUCTURE --------
  const timeSlots = [
    "9:00 - 10:00",
    "10:00 - 11:00",
    "BREAK",
    "11:10 - 12:00",
    "12:00 - 1:00",
    "LUNCH BREAK",
    "1:45 - 2:45",
    "2:45 - 3:45",
    "3:45 - 4:30",
  ];

  // -------- SUBJECT COLORS --------
  const subjectColors = [
    "#6366f1",
    "#ec4899",
    "#22c55e",
    "#f59e0b",
    "#06b6d4",
    "#a855f7",
    "#ef4444",
    "#14b8a6",
  ];

  const getSubjectColor = (subject) => {
    if (!subject) return "#6366f1";
    const index =
      Math.abs(
        subject
          .split("")
          .reduce((a, c) => a + c.charCodeAt(0), 0)
      ) % subjectColors.length;
    return subjectColors[index];
  };

  const filterBySlot = (slot) => {
    if (slot === "BREAK" || slot === "LUNCH BREAK") return [];
    return timetable?.filter((t) => t.slot === slot) || [];
  };

  // -------- BACKEND CALL --------
  const generate = async () => {
    if (!dept || !sem) {
      alert("Select department & semester");
      return;
    }

    setLoading(true);

    try {
      // -------------- FIX 1: Correct URL --------------
      const res = await fetch("http://localhost:5000/api/timetables/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          dept,
          sem,
          avoidMorningFirst,
          avoidLastHour,
          compact,
        }),
      });

      const data = await res.json();

      // -------------- FIX 2: Correct key from backend --------------
      if (!res.ok || !Array.isArray(data.timetable)) {
        console.log("Invalid backend response:", data);
        alert("Backend returned invalid format.");
        return;
      }

      setTimetable(data.timetable);
    } catch (err) {
      alert("Network error generating timetable.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // =============== UI START ===============
  return (
    <div className="dashboard-page page-fade">
      {/* HEADER */}
      <div className="dash-header">
        <div>
          <h1 className="dash-title">AI Timetable Generator</h1>
          <p className="dash-subtitle">
            Fully optimized weekly schedule with zero clashes.
          </p>
        </div>

        <div className="dash-pills">
          <div className="dash-pill-soft">Smart Mode</div>
          <div className="dash-pill">AI Engine · Live</div>
        </div>
      </div>

      {/* SETTINGS CARD */}
      <div className="glass-card fade-in anim-delay-1 generate-settings">
        <h2 className="gen-card-title">Generation Settings</h2>

        <div className="gen-grid">
          <div>
            <label className="input-label">Department</label>
            <input
              className="input-box"
              value={dept}
              onChange={(e) => setDept(e.target.value)}
              placeholder="CSE / ECE / ME"
            />
          </div>

          <div>
            <label className="input-label">Semester</label>
            <input
              className="input-box"
              value={sem}
              onChange={(e) => setSem(e.target.value)}
              placeholder="3 / 5 / 7"
            />
          </div>
        </div>

        {/* AI Preferences */}
        <h3 className="gen-subtitle">AI Preferences</h3>

        <div className="gen-ai-grid">
          <label className="gen-ai-row">
            <input
              type="checkbox"
              checked={avoidMorningFirst}
              onChange={(e) => setAvoidMorningFirst(e.target.checked)}
            />
            <span>Avoid morning 1st hour</span>
          </label>

          <label className="gen-ai-row">
            <input
              type="checkbox"
              checked={avoidLastHour}
              onChange={(e) => setAvoidLastHour(e.target.checked)}
            />
            <span>Avoid last hour</span>
          </label>

          <label className="gen-ai-row">
            <input
              type="checkbox"
              checked={compact}
              onChange={(e) => setCompact(e.target.checked)}
            />
            <span>Compact timetable (no gaps)</span>
          </label>
        </div>

        {/* Summary Pills */}
        <div className="gen-summary">
          <span className="gen-pill">Dept: {dept}</span>
          <span className="gen-pill">Sem: {sem}</span>
          <span className="gen-pill muted">
            {avoidMorningFirst ? "☕ Skip 1st hour" : "☕ Allow 1st hour"}
          </span>
          <span className="gen-pill muted">
            {avoidLastHour ? "🌙 Skip last hour" : "🌙 Allow last hour"}
          </span>
          <span className="gen-pill muted">
            {compact ? "📏 Compact" : "📏 Normal spacing"}
          </span>
        </div>

        <div className="gen-btn-row">
          <button className="pro-login-btn" disabled={loading} onClick={generate}>
            {loading ? "Generating…" : "Generate Timetable"}
          </button>
        </div>
      </div>

      {/* RESULTS BLOCK */}
      {timetable && (
        <div className="glass-card fade-in anim-delay-3 gen-results-block">
          <h2 className="gen-card-title">Weekly Timetable</h2>

          <div className="timetable-premium-grid">
            {timeSlots.map((slot, index) => {
              const rows = filterBySlot(slot);

              if (slot === "BREAK")
                return (
                  <div key={index} className="slot-break">
                    ☕ BREAK (11:00 – 11:10)
                  </div>
                );

              if (slot === "LUNCH BREAK")
                return (
                  <div key={index} className="slot-lunch">
                    🍽 LUNCH (1:00 – 1:45)
                  </div>
                );

              return (
                <div className="slot-card-premium float-card" key={index}>
                  <div className="slot-time-premium">{slot}</div>

                  {rows.length === 0 && (
                    <div className="slot-empty-premium">No class</div>
                  )}

                  {rows.map((r, i) => (
                    <div key={i} className="slot-entry-premium">
                      <span
                        className="subject-pill-premium"
                        style={{ background: getSubjectColor(r.subject) }}
                      >
                        {r.subject}
                      </span>

                      <span className="type-badge-premium">
                        {r.subject.toLowerCase().includes("lab")
                          ? "LAB"
                          : "THEORY"}
                      </span>

                      <span className="lecturer-premium">👤 {r.lecturer}</span>
                    </div>
                  ))}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
