// src/components/dashboard/DashboardWidgets.js
import React, { useEffect, useState } from "react";
import "./DashboardWidgets.css";

// Format helpers
const formatDate = (date) =>
  date.toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });

const formatTime = (date) =>
  date.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });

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

  const first = new Date(year, month, 1);
  const start = first.getDay();
  const days = new Date(year, month + 1, 0).getDate();

  const today = new Date();
  const isToday = (d) =>
    d === today.getDate() &&
    month === today.getMonth() &&
    year === today.getFullYear();

  let grid = [];
  let count = 1 - start;
  for (let i = 0; i < 42; i++) {
    grid.push(count);
    count++;
  }

  return (
    <div className="widget-card calendar-card">
      <div className="calendar-header">
        <button onClick={() => setViewDate(new Date(year, month - 1, 1))}>‹</button>
        <h3>{monthNames[month]} {year}</h3>
        <button onClick={() => setViewDate(new Date(year, month + 1, 1))}>›</button>
      </div>

      <div className="calendar-grid">
        {weekdayNames.map((d) => (
          <div key={d} className="day-name">{d}</div>
        ))}

        {grid.map((d, i) =>
          d < 1 || d > days ? (
            <div key={i} className="day empty"></div>
          ) : (
            <div key={i} className={`day ${isToday(d) ? "today" : ""}`}>
              {d}
            </div>
          )
        )}
      </div>
    </div>
  );
}

/* ---------------- UPCOMING EVENTS ---------------- */
function UpcomingEvents() {
  const events = [
    { date: "Dec 10", title: "Internal Assessment" },
    { date: "Dec 18", title: "Lab Exams" },
    { date: "Dec 22", title: "Final Timetable Release" },
  ];

  return (
    <div className="widget-card events-card">
      <h3>📌 Upcoming Events</h3>

      {events.map((e, index) => (
        <div key={index} className="event-row">
          <span className="event-date">{e.date}</span>
          <span className="event-title">{e.title}</span>
        </div>
      ))}
    </div>
  );
}

/* ---------------- TOP DATE & TIME ---------------- */
export default function DashboardWidgets() {
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setNow(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="widgets-container">
      {/* Top Date-Time Row */}
      <div className="top-datetime-bar glass-effect">
        <div className="date-text">📅 {formatDate(now)}</div>
        <div className="time-text">⏱ {formatTime(now)}</div>
      </div>

      {/* Calendar + Events side-by-side */}
      <div className="widgets-row">
        <MiniCalendar />
        <UpcomingEvents />
      </div>
    </div>
  );
}
