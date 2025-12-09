const express = require("express");
const router = express.Router();
const Lecturer = require("../models/Lecturer");

// GET all
router.get("/", async (req, res) => {
  try {
    const data = await Lecturer.find();
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// CREATE
router.post("/", async (req, res) => {
  try {
    const item = new Lecturer(req.body);
    await item.save();
    res.json(item);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// UPDATE
router.put("/:id", async (req, res) => {
  try {
    const updated = await Lecturer.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });

    if (!updated) return res.status(404).json({ error: "Lecturer not found" });

    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE
router.delete("/:id", async (req, res) => {
  try {
    const deleted = await Lecturer.findByIdAndDelete(req.params.id);

    if (!deleted)
      return res.status(404).json({ error: "Lecturer not found" });

    res.json({ message: "Lecturer deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
