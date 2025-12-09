const mongoose = require("mongoose");

const TimetableSchema = new mongoose.Schema({
  department: { type: String, required: true },
  semester: { type: Number, required: true },
  schedule: { type: Object },   // will store generated schedule
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Timetable", TimetableSchema);
