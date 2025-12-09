// src/components/Sidebar.js
import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import { useCounts } from "../context/CountsContext";
import { useAuth } from "../context/AuthContext";
import "./Sidebar.css";

/* ---------------- MINI CALENDAR ---------------- */
function MiniCalendar() {
  const [viewDate, setViewDate] = useState(new Date());

  const year = viewDate.getFullYear();
  const month = viewDate.getMonth();

  const monthNames = [
    "January","February","March","April","May","June",
    "July","August","September","October","November","December"
  ];

  const weekdayNames = ["S", "M", "T", "W", "T", "F", "S"];

  const firstDayOfMonth = new Date(year, month, 1);
  const startWeekday = firstDayOfMonth.getDay(); // 0=Sun
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const today = new Date();
  const isToday = (d) =>
    d === today.getDate() &&
    month === today.getMonth() &&
    year === today.getFullYear();

  // Build 6x7 grid
  const weeks = [];
  let currentDay = 1 - startWeekday;

  for (let w = 0; w < 6; w++) {
    const week = [];
    for (let i = 0; i < 7; i++) {
      week.push(currentDay < 1 || currentDay > daysInMonth ? null : currentDay);
      currentDay++;
    }
    weeks.push(week);
  }

  const changeMonth = (delta) => {
    setViewDate(new Date(year, month + delta, 1));
  };

  return (
    <div className="sidebar-calendar">
      <div className="cal-header">
        <button type="button" className="cal-nav-btn" onClick={() => changeMonth(-1)}>‹</button>

        <div className="cal-title">
          <span className="cal-month">{monthNames[month]}</span>
          <span className="cal-year">{year}</span>
        </div>

        <button type="button" className="cal-nav-btn" onClick={() => changeMonth(1)}>›</button>
      </div>

      <div className="cal-grid">
        {weekdayNames.map((d, i) => (
          <div key={`wd-${i}`} className="cal-weekday">{d}</div>
        ))}

        {weeks.map((week, wi) =>
          week.map((day, di) =>
            day === null ? (
              <div key={`e-${wi}-${di}`} className="cal-day empty" />
            ) : (
              <div key={`d-${wi}-${di}`} className={`cal-day ${isToday(day) ? "today" : ""}`}>
                {day}
              </div>
            )
          )
        )}
      </div>
    </div>
  );
}

/* ---------------- MAIN SIDEBAR ---------------- */

export default function Sidebar() {
  const { counts } = useCounts();
  const { user } = useAuth();

  const role = user?.role || "admin";
  const isAdmin = role === "admin";
  const isLecturer = role === "lecturer";
  const isStudent = role === "student";

  return (
    <aside className="sidebar-premium">
      
      {/* HEADER LOGO */}
      <div className="sidebar-header">
        <div className="sidebar-logo-circle">AI</div>
        <div className="sidebar-title-block">
          <h2 className="sidebar-title">Timetable</h2>
          <p className="sidebar-subtitle">Optimizer</p>
        </div>
      </div>

      {/* NAVIGATION */}
      <nav className="sidebar-menu">

        {/* Dashboard */}
        <NavLink to="/dashboard" className="sidebar-item">
          <span className="sidebar-icon">🏠</span>
          <span className="sidebar-label">Dashboard</span>
        </NavLink>

        {/* ADMIN SECTION */}
        {isAdmin && (
          <>
            <p className="menu-section">MASTER</p>

            <NavLink to="/departments" className="sidebar-item">
              <span className="sidebar-icon">🏛️</span>
              <span className="sidebar-label">Departments</span>
              <span className="badge-pill">{counts.departments ?? 0}</span>
            </NavLink>

            <NavLink to="/lecturers" className="sidebar-item">
              <span className="sidebar-icon">👩‍🏫</span>
              <span className="sidebar-label">Lecturers</span>
              <span className="badge-pill">{counts.lecturers ?? 0}</span>
            </NavLink>

            <NavLink to="/subjects" className="sidebar-item">
              <span className="sidebar-icon">📚</span>
              <span className="sidebar-label">Subjects</span>
              <span className="badge-pill">{counts.subjects ?? 0}</span>
            </NavLink>

            <NavLink to="/classrooms" className="sidebar-item">
              <span className="sidebar-icon">🏫</span>
              <span className="sidebar-label">Classrooms</span>
              <span className="badge-pill">{counts.classrooms ?? 0}</span>
            </NavLink>

            <p className="menu-section">TIMETABLE</p>

            <NavLink to="/generate" className="sidebar-item">
              <span className="sidebar-icon">⚡</span>
              <span className="sidebar-label">AI Generate</span>
            </NavLink>
          </>
        )}

        {/* TEACHER SECTION */}
        {isLecturer && (
          <>
            <p className="menu-section">MY WORK</p>

            <NavLink to="/my-timetable" className="sidebar-item">
              <span className="sidebar-icon">📅</span>
              <span className="sidebar-label">My Timetable</span>
            </NavLink>

            <NavLink to="/workload" className="sidebar-item">
              <span className="sidebar-icon">📊</span>
              <span className="sidebar-label">Workload</span>
            </NavLink>
          </>
        )}

        {/* STUDENT SECTION */}
        {isStudent && (
          <>
            <p className="menu-section">STUDENT</p>

            <NavLink to="/my-timetable" className="sidebar-item">
              <span className="sidebar-icon">📅</span>
              <span className="sidebar-label">My Timetable</span>
            </NavLink>
          </>
        )}

        {/* TOOLS */}
        <p className="menu-section">TOOLS</p>

        <NavLink to="/tools/ai-insights" className="sidebar-item">
          <span className="sidebar-icon">🤖</span>
          <span className="sidebar-label">AI Insights</span>
        </NavLink>

        <NavLink to="/tools/search" className="sidebar-item">
          <span className="sidebar-icon">🔍</span>
          <span className="sidebar-label">Global Search</span>
        </NavLink>

        <NavLink to="/tools/export" className="sidebar-item">
          <span className="sidebar-icon">⬇️</span>
          <span className="sidebar-label">Export Center</span>
        </NavLink>

        <NavLink to="/tools/notifications" className="sidebar-item">
          <span className="sidebar-icon">🔔</span>
          <span className="sidebar-label">Notifications</span>
        </NavLink>

        <NavLink to="/tools/help" className="sidebar-item">
          <span className="sidebar-icon">❓</span>
          <span className="sidebar-label">Help Center</span>
        </NavLink>

        {/* ACCOUNT SECTION */}
        <p className="menu-section">ACCOUNT</p>

        <NavLink to="/settings" className="sidebar-item">
          <span className="sidebar-icon">⚙️</span>
          <span className="sidebar-label">Profile & Settings</span>
        </NavLink>

        <NavLink
          to="/login"
          className="sidebar-item"
          onClick={() => {
            localStorage.clear();
            sessionStorage.clear();
          }}
        >
          <span className="sidebar-icon">🔒</span>
          <span className="sidebar-label">Logout</span>
        </NavLink>
      </nav>

      {/* MINI CALENDAR */}
      <MiniCalendar />

      {/* PREMIUM USER CARD (A2) */}
      <div className="sidebar-user-card">
        <div className="user-avatar">
          {(user?.name || "U")[0]}
        </div>

        <div className="user-meta">
          <div className="user-name">{user?.name || "User"}</div>
          <div className="user-role">
            {role === "admin" ? "Administrator" :
             role === "lecturer" ? "Lecturer" :
             "Student"}
          </div>
        </div>
      </div>

    </aside>
  );
}
