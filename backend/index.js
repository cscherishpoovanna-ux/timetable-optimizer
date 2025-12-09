// TIMETABLE GENERATOR WITH BREAKS
app.post("/api/timetable/generate", (req, res) => {
  const { dept, sem } = req.body;

  if (!dept || !sem) {
    return res.status(400).json({ error: "dept and sem required" });
  }

  const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

  // NEW CORRECTED TIME SLOTS
  const slots = [
    { time: "9:00 - 10:00", type: "class" },
    { time: "10:00 - 11:00", type: "class" },

    // 10 minute break
    { time: "11:00 - 11:10", type: "break", label: "BREAK" },

    { time: "11:10 - 12:00", type: "class" },
    { time: "12:00 - 1:00", type: "class" },

    // Lunch Break
    { time: "1:00 - 1:45", type: "break", label: "LUNCH BREAK" },

    { time: "2:45 - 3:45", type: "class" },
    { time: "3:45 - 4:30", type: "class" }
  ];

  // Dummy data (replace with DB later)
  const subjects = ["Data Structures", "OS", "DBMS", "Maths", "Elective"];
  const lecturers = ["Anitha", "Kiran", "Manoj", "Kavya"];
  let idx = 0;

  const items = [];

  days.forEach(day => {
    slots.forEach(slot => {

      // BREAK OR LUNCH BREAK ROW
      if (slot.type === "break") {
        items.push({
          day,
          slot: slot.time,
          subject: slot.label,   // "BREAK" or "LUNCH BREAK"
          lecturer: "",
          isBreak: true
        });
        return;
      }

      // NORMAL CLASS ROW
      items.push({
        day,
        slot: slot.time,
        subject: subjects[idx % subjects.length],
        lecturer: lecturers[idx % lecturers.length],
        isBreak: false
      });

      idx++;
    });
  });

  res.json({
    dept,
    sem,
    items
  });
});
