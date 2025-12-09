const mongoose = require("mongoose");

const LecturerSchema = new mongoose.Schema({
  name: { type: String, required: true },
  department: { type: String, required: true },
  subjects: [{ type: String }]
});

module.exports = mongoose.model("Lecturer", LecturerSchema);
