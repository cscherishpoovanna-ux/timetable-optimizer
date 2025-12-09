// backend/routes/timetables.js
const express = require("express");
const router = express.Router();

// ⚠️ These model names must match your files in backend/models.
// If needed, adjust the paths/names to match your project.
const Department = require("../models/Department");
const Lecturer = require("../models/Lecturer");
const Subject = require("../models/Subject");
const Classroom = require("../models/Classroom");

// POST /api/timetables/generate
router.post("/generate", async (req, res) => {
  try {
    const departments = await Department.find();
    const lecturers = await Lecturer.find();
    const subjects = await Subject.find();
    const classrooms = await Classroom.find();

    if (!departments.length) {
      return res.status(400).json({ error: "No departments found" });
    }
    if (!lecturers.length) {
      return res.status(400).json({ error: "No lecturers found" });
    }
    if (!subjects.length) {
      return res.status(400).json({ error: "No subjects found" });
    }
    if (!classrooms.length) {
      return res.status(400).json({ error: "No classrooms found" });
    }

    // ---- SIMPLE DEMO TIMETABLE LOGIC ----
    // For now, we just generate one fixed slot for each subject/section.
    const timetable = [];

    departments.forEach((dept) => {
      const deptSections = dept.sections || [];

      deptSections.forEach((section) => {
        subjects.forEach((sub) => {
          // Find a lecturer who teaches this subject (if you store that),
          // otherwise just take the first lecturer.
          const lecturer =
            lecturers.find((l) =>
              Array.isArray(l.subjects)
                ? l.subjects.includes(sub.name)
                : false
            ) || lecturers[0];

          const classroom = classrooms[0]; // pick first classroom for demo
          const slot = "Mon 9:00–10:00";   // fixed slot for now

          timetable.push({
            department: dept.name,
            section,
            subject: sub.name,
            lecturer: lecturer?.name || "TBD",
            classroom: classroom?.name || "Room 1",
            slot,
          });
        });
      });
    });

    return res.json({
      success: true,
      message: "Timetable generated (demo logic).",
      count: timetable.length,
      timetable,
    });
  } catch (err) {
    console.error("Generate timetable error:", err);
    res.status(500).json({ error: "Server error while generating timetable" });
  }
});

module.exports = router;
