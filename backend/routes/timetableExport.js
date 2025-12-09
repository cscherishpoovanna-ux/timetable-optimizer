// routes/timetableExport.js
const express = require("express");
const PDFDocument = require("pdfkit");
const ExcelJS = require("exceljs");

const router = express.Router();

// ===== PDF EXPORT =====
router.post("/pdf", (req, res) => {
  const { department, section, timetable } = req.body;

  if (!timetable) {
    return res.status(400).json({ error: "Missing timetable" });
  }

  res.setHeader("Content-Type", "application/pdf");
  res.setHeader("Content-Disposition", `attachment; filename=timetable.pdf`);

  const doc = new PDFDocument();
  doc.pipe(res);

  doc.fontSize(22).text("AI Timetable", { underline: true });
  doc.moveDown();

  doc.fontSize(14).text(`Department: ${department}`);
  doc.text(`Section: ${section}`);
  doc.moveDown();

  Object.entries(timetable).forEach(([day, slots]) => {
    doc.fontSize(16).text(day);
    doc.fontSize(12).text(
      slots.map((s) => `${s.time}: ${s.subject} (${s.lecturer})`).join("\n")
    );
    doc.moveDown();
  });

  doc.end();
});

// ===== EXCEL EXPORT =====
router.post("/excel", async (req, res) => {
  const { department, section, timetable } = req.body;

  if (!timetable) {
    return res.status(400).json({ error: "Missing timetable" });
  }

  const wb = new ExcelJS.Workbook();
  const ws = wb.addWorksheet("Timetable");

  ws.addRow(["Department", department]);
  ws.addRow(["Section", section]);
  ws.addRow([]);
  ws.addRow(["Day", "9–10", "10–11", "11–12", "12–1", "2–3", "3–4"]);

  Object.entries(timetable).forEach(([day, slots]) => {
    ws.addRow([
      day,
      ...slots.map((s) => `${s.subject} (${s.lecturer})`),
    ]);
  });

  res.setHeader(
    "Content-Disposition",
    `attachment; filename=timetable.xlsx`
  );
  res.setHeader(
    "Content-Type",
    "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
  );

  await wb.xlsx.write(res);
  res.end();
});

module.exports = router;
