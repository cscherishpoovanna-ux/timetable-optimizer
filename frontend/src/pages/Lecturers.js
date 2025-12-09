// src/pages/Lecturers.js (Premium Version)
import React, { useState, useEffect } from "react";
import "../App.css";
import "./Lecturers.css";
import { useCounts } from "../context/CountsContext";

export default function Lecturers() {
  const [lecturers, setLecturers] = useState([
    {
      id: 1,
      name: "Lecturer A",
      dept: "CSE",
      subjects: ["DSA", "OS"],
      load: 10,
    },
    {
      id: 2,
      name: "Lecturer B",
      dept: "ECE",
      subjects: ["Signals", "VLSI"],
      load: 14,
    },
  ]);

  const { updateCounts } = useCounts();

  // Update global lecturer count
  useEffect(() => {
    updateCounts((prev) => ({
      ...prev,
      lecturers: lecturers.length,
    }));
  }, [lecturers]);

  const [form, setForm] = useState({
    name: "",
    dept: "",
    subjects: "",
    load: "",
  });

  const [editingId, setEditingId] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const resetForm = () => {
    setForm({ name: "", dept: "", subjects: "", load: "" });
    setEditingId(null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.dept) return;

    const subjectList = form.subjects
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);

    const newLecturer = {
      name: form.name,
      dept: form.dept,
      subjects: subjectList,
      load: Number(form.load || 0),
    };

    if (editingId) {
      setLecturers((prev) =>
        prev.map((l) => (l.id === editingId ? { ...l, ...newLecturer } : l))
      );
    } else {
      setLecturers((prev) => [
        ...prev,
        { id: Date.now(), ...newLecturer },
      ]);
    }

    resetForm();
  };

  const handleEdit = (lec) => {
    setForm({
      name: lec.name,
      dept: lec.dept,
      subjects: lec.subjects.join(", "),
      load: String(lec.load),
    });
    setEditingId(lec.id);
  };

  const handleDelete = (id) => {
    if (!window.confirm("Remove this lecturer?")) return;
    setLecturers((prev) => prev.filter((l) => l.id !== id));
    if (editingId === id) resetForm();
  };

  // Load badge colors
  const loadClass = (load) => {
    if (load >= 16) return "badge-load high";
    if (load >= 10) return "badge-load mid";
    return "badge-load low";
  };

  return (
    <div className="page-content fade-page lecturers-page">
      {/* HEADER */}
      <div className="premium-header">
        <div>
          <h1 className="premium-title">Lecturers</h1>
          <p className="premium-sub">
            Manage lecturers, subject mapping & workload
          </p>
        </div>
      </div>

      {/* FORM CARD */}
      <div className="glass-card premium-card fade-slide-up">
        <h3 className="premium-card-title">
          {editingId ? "Edit Lecturer" : "Add Lecturer"}
        </h3>

        <form className="premium-form-grid" onSubmit={handleSubmit}>
          <div className="premium-form-field">
            <label className="premium-label">Name</label>
            <input
              className="premium-input"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Lecturer Name"
            />
          </div>

          <div className="premium-form-field">
            <label className="premium-label">Department</label>
            <input
              className="premium-input"
              name="dept"
              value={form.dept}
              onChange={handleChange}
              placeholder="CSE / ECE / ME"
            />
          </div>

          <div className="premium-form-field">
            <label className="premium-label">Subjects (comma separated)</label>
            <input
              className="premium-input"
              name="subjects"
              value={form.subjects}
              onChange={handleChange}
              placeholder="DSA, OS, DBMS"
            />
          </div>

          <div className="premium-form-field">
            <label className="premium-label">Weekly Hours (Workload)</label>
            <input
              className="premium-input"
              type="number"
              name="load"
              value={form.load}
              onChange={handleChange}
              placeholder="12"
            />
          </div>

          <div className="premium-actions-row">
            <button type="submit" className="premium-btn">
              {editingId ? "Save Changes" : "Add Lecturer"}
            </button>

            {editingId && (
              <button
                type="button"
                className="premium-btn secondary"
                onClick={resetForm}
              >
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>

      {/* TABLE CARD */}
      <div className="glass-card premium-card fade-slide-up" style={{ marginTop: 24 }}>
        <div className="premium-list-header">
          <h3 className="premium-card-title">Lecturer List</h3>
          <span className="premium-pill">Total: {lecturers.length}</span>
        </div>

        <table className="premium-table glow-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Dept</th>
              <th>Subjects</th>
              <th>Workload</th>
              <th style={{ width: 150 }}>Actions</th>
            </tr>
          </thead>

          <tbody>
            {lecturers.map((l) => (
              <tr key={l.id}>
                <td>{l.name}</td>

                <td>
                  <span className="premium-code-pill">{l.dept}</span>
                </td>

                <td>
                  <div className="pill-row">
                    {l.subjects.map((s, i) => (
                      <span key={i} className="pill pill-soft">
                        {s}
                      </span>
                    ))}
                  </div>
                </td>

                <td>
                  <span className={loadClass(l.load)}>
                    {l.load} hrs/week
                  </span>
                </td>

                <td>
                  <button
                    className="premium-btn-sm edit"
                    onClick={() => handleEdit(l)}
                  >
                    Edit
                  </button>

                  <button
                    className="premium-btn-sm delete"
                    onClick={() => handleDelete(l.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}

            {/* NO RESULTS */}
            {lecturers.length === 0 && (
              <tr>
                <td colSpan="5" className="empty-text">
                  No lecturers added.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
