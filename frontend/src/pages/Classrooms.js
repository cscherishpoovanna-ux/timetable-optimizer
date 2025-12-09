// src/pages/Classrooms.js (Premium UI Upgrade)
import React, { useState, useEffect } from "react";
import "../App.css";
import "./Classrooms.css";
import { useCounts } from "../context/CountsContext";

export default function Classrooms() {
  const [rooms, setRooms] = useState([
    { id: 1, name: "C-101", capacity: 60, type: "Lecture Hall", status: "Available" },
    { id: 2, name: "Lab-3", capacity: 30, type: "Computer Lab", status: "In Use" },
  ]);

  const { updateCounts } = useCounts();

  // Update global classroom count
  useEffect(() => {
    updateCounts((prev) => ({
      ...prev,
      classrooms: rooms.length,
    }));
  }, [rooms]);

  const [form, setForm] = useState({
    name: "",
    capacity: "",
    type: "",
    status: "Available",
  });

  const [editingId, setEditingId] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const resetForm = () => {
    setForm({ name: "", capacity: "", type: "", status: "Available" });
    setEditingId(null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.capacity) return;

    const room = {
      name: form.name,
      capacity: Number(form.capacity),
      type: form.type || "Classroom",
      status: form.status,
    };

    if (editingId) {
      setRooms((prev) =>
        prev.map((r) => (r.id === editingId ? { ...r, ...room } : r))
      );
    } else {
      setRooms((prev) => [...prev, { id: Date.now(), ...room }]);
    }

    resetForm();
  };

  const handleEdit = (room) => {
    setForm({
      name: room.name,
      capacity: String(room.capacity),
      type: room.type,
      status: room.status,
    });
    setEditingId(room.id);
  };

  const handleDelete = (id) => {
    if (!window.confirm("Delete this room?")) return;
    setRooms((prev) => prev.filter((r) => r.id !== id));
    if (editingId === id) resetForm();
  };

  const statusClass = (status) => {
    if (status === "Available") return "badge-room available";
    if (status === "In Use") return "badge-room inuse";
    return "badge-room maintenance";
  };

  return (
    <div className="page-content fade-page classrooms-page">
      {/* HEADER */}
      <div className="premium-header">
        <div>
          <h1 className="premium-title">Classrooms & Labs</h1>
          <p className="premium-sub">
            Manage capacities, room types & availability
          </p>
        </div>
      </div>

      {/* FORM CARD */}
      <div className="glass-card premium-card fade-slide-up">
        <h3 className="premium-card-title">
          {editingId ? "Edit Room" : "Add Room"}
        </h3>

        <form className="premium-form-grid" onSubmit={handleSubmit}>
          <div className="premium-form-field">
            <label className="premium-label">Room Name</label>
            <input
              className="premium-input"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="C-101 / Lab-3"
            />
          </div>

          <div className="premium-form-field">
            <label className="premium-label">Capacity</label>
            <input
              className="premium-input"
              type="number"
              name="capacity"
              value={form.capacity}
              onChange={handleChange}
              placeholder="60"
            />
          </div>

          <div className="premium-form-field">
            <label className="premium-label">Type</label>
            <input
              className="premium-input"
              name="type"
              value={form.type}
              onChange={handleChange}
              placeholder="Lecture Hall / Computer Lab"
            />
          </div>

          <div className="premium-form-field">
            <label className="premium-label">Status</label>
            <select
              className="premium-input"
              name="status"
              value={form.status}
              onChange={handleChange}
            >
              <option value="Available">Available</option>
              <option value="In Use">In Use</option>
              <option value="Maintenance">Maintenance</option>
            </select>
          </div>

          <div className="premium-actions-row">
            <button type="submit" className="premium-btn">
              {editingId ? "Save Changes" : "Add Room"}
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

      {/* ROOM CARDS GRID */}
      <div className="classroom-grid fade-slide-up">
        {rooms.map((r) => (
          <div key={r.id} className="classroom-card premium-room-card glass-card">
            <div className="classroom-header">
              <h3 className="room-title">{r.name}</h3>
              <span className={statusClass(r.status)}>{r.status}</span>
            </div>

            <p className="room-type">{r.type}</p>
            <p className="room-capacity">
              Capacity: <strong>{r.capacity}</strong> students
            </p>

            <div className="premium-card-actions">
              <button className="premium-btn-sm edit" onClick={() => handleEdit(r)}>
                Edit
              </button>

              <button
                className="premium-btn-sm delete"
                onClick={() => handleDelete(r.id)}
              >
                Delete
              </button>
            </div>
          </div>
        ))}

        {/* EMPTY STATE */}
        {rooms.length === 0 && (
          <p className="empty-text" style={{ marginTop: 16 }}>
            No rooms added yet.
          </p>
        )}
      </div>
    </div>
  );
}
