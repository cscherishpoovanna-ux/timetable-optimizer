// src/pages/Departments.js (Premium FIXED)
import React, { useState, useEffect } from "react";
import "./Departments.css";
import "../App.css";
import { useCounts } from "../context/CountsContext";

export default function Departments() {
  const [name, setName] = useState("");
  const [code, setCode] = useState("");
  const [hod, setHod] = useState("");

  const [departments, setDepartments] = useState([
    { code: "CSE", name: "Computer Science", hod: "Dr. Anitha" },
    { code: "ECE", name: "Electronics & Communication", hod: "Dr. Kiran" },
  ]);

  const { updateCounts } = useCounts();

  useEffect(() => {
    updateCounts((prev) => ({
      ...prev,
      departments: departments.length,
    }));
  }, [departments]);

  const addDepartment = () => {
    if (!name || !code || !hod) {
      alert("Please fill all fields");
      return;
    }

    setDepartments((prev) => [
      ...prev,
      { code: code.toUpperCase(), name, hod },
    ]);

    setName("");
    setCode("");
    setHod("");
  };

  return (
    <div className="page-content fade-page dept-page">

      {/* PAGE HEADER */}
      <div className="premium-header">
        <h1 className="premium-title">Departments</h1>
        <p className="premium-sub">
          Manage academic departments & heads of departments.
        </p>
      </div>

      {/* ⭐ ADD DEPARTMENT CARD (THIS WAS NOT RENDERING EARLIER) */}
      <div className="glass-card premium-card fade-slide-up dept-card">
        <h3 className="premium-card-title">Add Department</h3>

        <div className="premium-form-grid">
          <div className="premium-form-field">
            <label className="premium-label">Department Name</label>
            <input
              className="premium-input"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Computer Science"
            />
          </div>

          <div className="premium-form-field">
            <label className="premium-label">Code</label>
            <input
              className="premium-input"
              value={code}
              onChange={(e) => setCode(e.target.value.toUpperCase())}
              placeholder="CSE"
            />
          </div>

          <div className="premium-form-field full-field">
            <label className="premium-label">Head of Department</label>
            <input
              className="premium-input"
              value={hod}
              onChange={(e) => setHod(e.target.value)}
              placeholder="Dr. Anitha"
            />
          </div>
        </div>

        <button className="premium-btn dept-add-btn" onClick={addDepartment}>
          Add Department
        </button>
      </div>

      {/* LIST CARD */}
      <div className="glass-card premium-card fade-slide-up dept-list-card">
        <div className="dept-list-header">
          <h3 className="premium-card-title">Department List</h3>
          <span className="table-pill">Total: {departments.length}</span>
        </div>

        <table className="data-table glow-table">
          <thead>
            <tr>
              <th>Code</th>
              <th>Department</th>
              <th>HOD</th>
              <th style={{ width: 120 }}>Actions</th>
            </tr>
          </thead>

          <tbody>
            {departments.map((d, index) => (
              <tr key={index}>
                <td><span className="pill pill-code">{d.code}</span></td>
                <td>{d.name}</td>
                <td>{d.hod}</td>
                <td className="actions-col">
                  <button className="table-btn">Edit</button>
                  <button className="table-btn danger">Delete</button>
                </td>
              </tr>
            ))}

            {departments.length === 0 && (
              <tr>
                <td colSpan="4" style={{ textAlign: "center", padding: 16 }}>
                  No departments added yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

    </div>
  );
}
