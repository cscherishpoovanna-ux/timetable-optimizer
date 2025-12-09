import React, { useState, useEffect } from "react";

function Header() {
  const [darkMode, setDarkMode] = useState(
    () => localStorage.getItem("theme") === "dark"
  );

  useEffect(() => {
    const theme = darkMode ? "dark" : "light";
    localStorage.setItem("theme", theme);
    document.documentElement.setAttribute("data-theme", theme);
  }, [darkMode]);

  return (
    <header
      style={{
        height: "64px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0 32px",
        borderBottom: "1px solid rgba(148,163,184,0.3)",
        background: "var(--header-bg)",
        color: "var(--text-main)",
        position: "sticky",
        top: 0,
        zIndex: 10,
      }}
    >
      <h1 style={{ fontSize: "20px", fontWeight: 700 }}>
        Timetable Optimizer
      </h1>

      <button
        onClick={() => setDarkMode((prev) => !prev)}
        style={{
          padding: "8px 16px",
          borderRadius: "999px",
          border: "1px solid rgba(148,163,184,0.6)",
          background: darkMode ? "#020617" : "#0f172a",
          color: "#e5e7eb",
          cursor: "pointer",
          fontSize: "14px",
          display: "flex",
          alignItems: "center",
          gap: "6px",
        }}
      >
        <span>{darkMode ? "🌙" : "☀️"}</span>
        {darkMode ? "Dark mode" : "Light mode"}
      </button>
    </header>
  );
}

export default Header;
