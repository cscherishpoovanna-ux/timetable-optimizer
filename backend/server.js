// =============================
//  BACKEND SERVER (server.js)
// =============================
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const dotenv = require("dotenv");

// ROUTES
const departmentRoutes = require("./routes/departments");
const lecturerRoutes = require("./routes/lecturers");
const subjectRoutes = require("./routes/subjects");
const classroomRoutes = require("./routes/classrooms");
const timetableRoutes = require("./routes/timetables");

// EXPORT ROUTE (PDF + EXCEL)
const timetableExportRoutes = require("./routes/timetableExport");

dotenv.config();
const app = express();

// =============================
//  MIDDLEWARE
// =============================
app.use(cors());
app.use(express.json());

// Simple health check
app.get("/", (req, res) => {
  res.json({ status: "ok", message: "Timetable backend running" });
});

// =============================
//  API ROUTES
// =============================
app.use("/api/departments", departmentRoutes);
app.use("/api/lecturers", lecturerRoutes);
app.use("/api/subjects", subjectRoutes);
app.use("/api/classrooms", classroomRoutes);
app.use("/api/timetables", timetableRoutes);
app.use("/api/export", timetableExportRoutes);

// =============================
//  MONGO CONNECTION
// =============================

// ❗❗ NO useNewUrlParser OR useUnifiedTopology ❗❗
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => console.log("❌ MongoDB Error:", err));

// =============================
//  START SERVER
// =============================
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
