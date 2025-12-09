const mongoose = require("mongoose");

const SubjectSchema = new mongoose.Schema({
  name: { type: String, required: true },
  code: { type: String, required: true },
  department: { type: String, required: true },
  semester: { type: Number, required: true },
  assignedLecturer: { type: String }
});

module.exports = mongoose.model("Subject", SubjectSchema);
