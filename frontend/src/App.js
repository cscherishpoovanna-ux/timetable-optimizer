// src/App.js
import React from "react";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";

import { useAuth } from "./context/AuthContext";
import { useTheme } from "./context/ThemeContext";

import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";

import Login from "./pages/Login";

/* DASHBOARDS */
import AdminDashboard from "./pages/AdminDashboard";
import LecturerDashboard from "./pages/LecturerDashboard";
import StudentDashboard from "./pages/StudentDashboard";

/* ADMIN PAGES */
import Departments from "./pages/Departments";
import Lecturers from "./pages/Lecturers";
import Subjects from "./pages/Subjects";
import Classrooms from "./pages/Classrooms";
import Generate from "./pages/Generate";

/* CALENDAR */
import CalendarPage from "./pages/CalendarPage";

/* TOOLS (NEW) */
import AiInsights from "./pages/tools/AiInsights";
import SearchTool from "./pages/tools/SearchTool";
import ExportCenter from "./pages/tools/ExportCenter";
import Notifications from "./pages/tools/Notifications";
import HelpCenter from "./pages/tools/HelpCenter";

import "./App.css";

export default function App() {
  const { isAuthenticated, user } = useAuth();
  const { style } = useTheme();
  const location = useLocation();

  const role = user?.role;
  const isLoginPage = location.pathname === "/login";

  const redirectToRole = () => {
    switch (role) {
      case "admin":
        return "/dashboard/admin";
      case "lecturer":
        return "/dashboard/lecturer";
      case "student":
        return "/dashboard/student";
      default:
        return "/login";
    }
  };

  return (
    <div className={`${isLoginPage ? "login-layout" : "layout"} app-style-${style}`}>
      
      {/* Sidebar + Topbar only when logged in */}
      {!isLoginPage && isAuthenticated && <Sidebar />}

      <main className={isLoginPage ? "login-main" : "main-content"}>
        {!isLoginPage && isAuthenticated && <Topbar />}

        <Routes>

          {/* LOGIN */}
          <Route path="/login" element={<Login />} />

          {/* ADMIN DASHBOARD */}
          <Route
            path="/dashboard/admin"
            element={
              isAuthenticated && role === "admin" ? (
                <AdminDashboard />
              ) : (
                <Navigate to="/login" replace />
              )
            }
          />

          {/* LECTURER DASHBOARD */}
          <Route
            path="/dashboard/lecturer"
            element={
              isAuthenticated && role === "lecturer" ? (
                <LecturerDashboard />
              ) : (
                <Navigate to="/login" replace />
              )
            }
          />

          {/* STUDENT DASHBOARD */}
          <Route
            path="/dashboard/student"
            element={
              isAuthenticated && role === "student" ? (
                <StudentDashboard />
              ) : (
                <Navigate to="/login" replace />
              )
            }
          />

          {/* ADMIN PAGES */}
          <Route
            path="/departments"
            element={isAuthenticated && role === "admin" ? <Departments /> : <Navigate to="/login" />}
          />
          <Route
            path="/lecturers"
            element={isAuthenticated && role === "admin" ? <Lecturers /> : <Navigate to="/login" />}
          />
          <Route
            path="/subjects"
            element={isAuthenticated && role === "admin" ? <Subjects /> : <Navigate to="/login" />}
          />
          <Route
            path="/classrooms"
            element={isAuthenticated && role === "admin" ? <Classrooms /> : <Navigate to="/login" />}
          />
          <Route
            path="/generate"
            element={isAuthenticated && role === "admin" ? <Generate /> : <Navigate to="/login" />}
          />

          {/* CALENDAR (ALL ROLES) */}
          <Route
            path="/calendar"
            element={isAuthenticated ? <CalendarPage /> : <Navigate to="/login" />}
          />

          {/* ======================
              NEW TOOL ROUTES
          ====================== */}
          <Route
            path="/tools/ai-insights"
            element={isAuthenticated ? <AiInsights /> : <Navigate to="/login" />}
          />

          <Route
            path="/tools/search"
            element={isAuthenticated ? <SearchTool /> : <Navigate to="/login" />}
          />

          <Route
            path="/tools/export"
            element={isAuthenticated ? <ExportCenter /> : <Navigate to="/login" />}
          />

          <Route
            path="/tools/notifications"
            element={isAuthenticated ? <Notifications /> : <Navigate to="/login" />}
          />

          <Route
            path="/tools/help"
            element={isAuthenticated ? <HelpCenter /> : <Navigate to="/login" />}
          />

          {/* AUTO REDIRECT */}
          <Route
            path="/dashboard"
            element={
              isAuthenticated ? (
                <Navigate to={redirectToRole()} replace />
              ) : (
                <Navigate to="/login" replace />
              )
            }
          />

          {/* DEFAULT */}
          <Route
            path="*"
            element={
              isAuthenticated ? (
                <Navigate to={redirectToRole()} replace />
              ) : (
                <Navigate to="/login" replace />
              )
            }
          />
        </Routes>
      </main>
    </div>
  );
}
