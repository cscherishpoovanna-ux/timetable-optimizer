const express = require("express");
const router = express.Router();
const TimetableGenerator = require("../services/timetableGenerator");

// MAIN: Generate timetable from user config (no DB)
router.post("/generate-from-config", async (req, res) => {
  try {
    const {
      departments,
      subjects,
      lecturers,
      classrooms,
      workingDays,
      timeSlots,
      rules
    } = req.body;

    // Convert user config into GA input
    const config = {
      workingDays,
      timeSlots,
      mutationRate: 0.1,
      generations: 80,
      populationSize: 40,
      rules
    };

    // Use GA class
    const generator = new TimetableGenerator(
      departments,
      lecturers,
      subjects,
      classrooms,
      config
    );

    const result = generator.generate();

    res.status(201).json({
      message: "Full timetable successfully generated from user config",
      timetable: result.schedule,
      conflicts: result.conflicts,
      workload: result.workload,
    });

  } catch (err) {
    res.status(500).json({ message: "Error generating timetable", error: err.message });
  }
});

module.exports = router;
