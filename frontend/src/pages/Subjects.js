// src/pages/Subjects.js (Premium UI Upgrade)
import React, { useState, useEffect } from "react";
import "../App.css";
import "./Subjects.css";
import { useCounts } from "../context/CountsContext";

export default function Subjects() {
  const [subjects, setSubjects] = useState([
    { id: 1, code: "CS301", name: "Data Structures", type: "Theory", sem: "3" },
    { id: 2, code: "CS302L", name: "DS Lab", type: "Lab", sem: "3" },
  ]);

  const [form, setForm] = useState({
    code: "",
    name: "",
    type: "Theory",
    sem: "",
  });

  const [editingId, setEditingId] = useState(null);
  const [filterSem, setFilterSem] = useState("all");

  const { updateCounts } = useCounts();

  // 🔥 Update global subject count
  useEffect(() => {
    updateCounts((prev) => ({
      ...prev,
      subjects: subjects.length,
    }));
  }, [subjects]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const resetForm = () => {
    setForm({ code: "", name: "", type: "Theory", sem: "" });
    setEditingId(null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.code || !form.name) return;

    if (editingId) {
      setSubjects((prev) =>
        prev.map((s) => (s.id === editingId ? { ...s, ...form } : s))
      );
    } else {
      setSubjects((prev) => [...prev, { id: Date.now(), ...form }]);
    }

    resetForm();
  };

  const handleEdit = (subj) => {
    setForm({
      code: subj.code,
      name: subj.name,
      type: subj.type,
      sem: subj.sem,
    });
    setEditingId(subj.id);
  };

  const handleDelete = (id) => {
    if (!window.confirm("Delete this subject?")) return;
    setSubjects((prev) => prev.filter((s) => s.id !== id));
    if (editingId === id) resetForm();
  };

  const filteredSubjects =
    filterSem === "all" ? subjects : subjects.filter((s) => s.sem === filterSem);

  const typeBadge = (type) =>
    type === "Lab" ? "badge-type lab" : "badge-type theory";

  return (
    <div className="page-content fade-page subjects-page">
      {/* HEADER */}
      <div className="premium-header">
        <div>
          <h1 className="premium-title">Subjects</h1>
          <p className="premium-sub">Manage theory & lab subjects with ease</p>
        </div>

        {/* FILTER */}
        <div className="premium-filter-box">
          <label className="premium-label-small">Filter by Semester</label>
          <select
            className="premium-input"
            value={filterSem}
            onChange={(e) => setFilterSem(e.target.value)}
          >
            <option value="all">All</option>
            <option value="1">Sem 1</option>
            <option value="2">Sem 2</option>
            <option value="3">Sem 3</option>
            <option value="4">Sem 4</option>
            <option value="5">Sem 5</option>
            <option value="6">Sem 6</option>
          </select>
        </div>
      </div>

      {/* FORM CARD */}
      <div className="glass-card premium-card fade-slide-up">
        <h3 className="premium-card-title">
          {editingId ? "Edit Subject" : "Add Subject"}
        </h3>

        <form className="premium-form-grid" onSubmit={handleSubmit}>
          <div className="premium-form-field">
            <label className="premium-label">Code</label>
            <input
              className="premium-input"
              name="code"
              value={form.code}
              onChange={handleChange}
              placeholder="CS301"
            />
          </div>

          <div className="premium-form-field">
            <label className="premium-label">Subject Name</label>
            <input
              className="premium-input"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Data Structures"
            />
          </div>

          <div className="premium-form-field">
            <label className="premium-label">Type</label>
            <select
              className="premium-input"
              name="type"
              value={form.type}
              onChange={handleChange}
            >
              <option value="Theory">Theory</option>
              <option value="Lab">Lab</option>
            </select>
          </div>

          <div className="premium-form-field">
            <label className="premium-label">Semester</label>
            <input
              className="premium-input"
              name="sem"
              value={form.sem}
              onChange={handleChange}
              placeholder="3"
            />
          </div>

          <div className="premium-actions-row">
            <button type="submit" className="premium-btn">
              {editingId ? "Save Changes" : "Add Subject"}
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

      {/* TABLE */}
      <div className="glass-card premium-card fade-slide-up" style={{ marginTop: 24 }}>
        <div className="premium-list-header">
          <h3 className="premium-card-title">Subjects List</h3>
          <span className="premium-pill">Total: {filteredSubjects.length}</span>
        </div>

        <table className="premium-table glow-table">
          <thead>
            <tr>
              <th>Code</th>
              <th>Subject</th>
              <th>Type</th>
              <th>Semester</th>
              <th style={{ width: 150 }}>Actions</th>
            </tr>
          </thead>

          <tbody>
            {filteredSubjects.map((s) => (
              <tr key={s.id}>
                <td>
                  <span className="premium-code-pill">{s.code}</span>
                </td>

                <td>{s.name}</td>

                <td>
                  <span className={typeBadge(s.type)}>{s.type}</span>
                </td>

                <td>Sem {s.sem}</td>

                <td>
                  <button className="premium-btn-sm edit" onClick={() => handleEdit(s)}>
                    Edit
                  </button>

                  <button
                    className="premium-btn-sm delete"
                    onClick={() => handleDelete(s.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}

            {filteredSubjects.length === 0 && (
              <tr>
                <td colSpan="5" className="empty-text">
                  No subjects for this filter.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
