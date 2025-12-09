// src/pages/CalendarPage.js
import React, { useState } from "react";
import "./CalendarPage.css";

export default function CalendarPage() {
  const today = new Date();
  const [viewDate, setViewDate] = useState(today);

  const monthNames = [
    "January","February","March","April","May","June",
    "July","August","September","October","November","December"
  ];

  const weekDays = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];

  const year = viewDate.getFullYear();
  const month = viewDate.getMonth();
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const isToday = (day) =>
    day === today.getDate() &&
    month === today.getMonth() &&
    year === today.getFullYear();

  // Build days
  const daysArray = [];
  for (let i = 0; i < firstDay; i++) daysArray.push(null);
  for (let d = 1; d <= daysInMonth; d++) daysArray.push(d);

  return (
    <div className="calendar-container">
      {/* HEADER */}
      <div className="calendar-header">
        <button onClick={() => setViewDate(new Date(year, month - 1, 1))}>
          ‹
        </button>

        <h2>
          {monthNames[month]} {year}
        </h2>

        <button onClick={() => setViewDate(new Date(year, month + 1, 1))}>
          ›
        </button>
      </div>

      {/* WEEKDAY LABELS */}
      <div className="weekday-row">
        {weekDays.map((w) => (
          <div key={w} className="weekday">
            {w}
          </div>
        ))}
      </div>

      {/* CALENDAR GRID */}
      <div className="calendar-grid">
        {daysArray.map((day, i) =>
          day ? (
            <div
              key={i}
              className={`calendar-day ${isToday(day) ? "today" : ""}`}
            >
              {day}
            </div>
          ) : (
            <div key={i} className="calendar-day empty"></div>
          )
        )}
      </div>
    </div>
  );
}
