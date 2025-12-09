// src/context/ThemeContext.js
import React, { createContext, useContext, useEffect, useState } from "react";

const ThemeContext = createContext();

export function ThemeProvider({ children }) {
  // LOAD FROM LOCAL STORAGE
  const [theme, setTheme] = useState(
    localStorage.getItem("theme") || "light"
  );

  const [style, setStyle] = useState(
    localStorage.getItem("dashboard_style") || "glass"
  );

  // APPLY THEME TO BODY
  useEffect(() => {
    document.body.classList.toggle("dark-theme", theme === "dark");
    localStorage.setItem("theme", theme);
  }, [theme]);

  // APPLY STYLE TO BODY
  useEffect(() => {
    document.body.setAttribute("data-style", style);
    localStorage.setItem("dashboard_style", style);
  }, [style]);

  const toggleTheme = () =>
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));

  return (
    <ThemeContext.Provider
      value={{
        theme,
        toggleTheme,
        style,
        setStyle,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
