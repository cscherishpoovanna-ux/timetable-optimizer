const mongoose = require("mongoose");

const ClassroomSchema = new mongoose.Schema({
  name: { type: String, required: true },
  capacity: { type: Number, required: true },
  type: { type: String, default: "theory" } // theory / lab
});

module.exports = mongoose.model("Classroom", ClassroomSchema);
