// backend/routes/generateConfig.js
const express = require('express');
const router = express.Router();
const TimetableModel = require('../models/Timetable'); // saves timetable if model exists

// Utilities
function expandSlots(workingDays, timeSlots) {
  const arr = [];
  for (const d of workingDays) for (const s of timeSlots) arr.push(`${d}|${s}`);
  return arr;
}
function deepCopy(obj){ return JSON.parse(JSON.stringify(obj)); }

// Generator implementing the rules from the frontend
function generateFromConfig(cfg) {
  const config = Object.assign({
    workingDays: ["Mon","Tue","Wed","Thu","Fri"],
    timeSlots: ["09:00-10:00","10:00-11:00","11:10-12:00","12:00-13:00"],
    rules: {
      labsOncePerWeek: true,
      exclusiveLecturerPerSection: true,
      preventLecturerTeachingTwoSubjectsSameSection: true
    }
  }, cfg || {});

  const days = config.workingDays;
  const slots = config.timeSlots;
  const slotList = expandSlots(days, slots);

  const departments = deepCopy(config.departments || []);
  const lecturers = deepCopy(config.lecturers || []);
  const classrooms = deepCopy(config.classrooms || []);

  // lecturer map & defaults
  const lecturerMap = {};
  for (const l of lecturers) lecturerMap[l.name] = Object.assign({ maxHoursPerWeek: 20, subjectsCanTeach: [] }, l);

  const rooms = classrooms.map(r => ({ name: r.name, type: r.type || 'theory' }));

  // occupancy map
  const occupancy = {};
  function isFree(key, roomName, lecturerName, sectionKey) {
    const occ = occupancy[key];
    if (!occ) return true;
    if (roomName && occ.rooms.has(roomName)) return false;
    if (lecturerName && occ.lecs.has(lecturerName)) return false;
    if (sectionKey && occ.sectionKeys.has(sectionKey)) return false;
    return true;
  }
  function book(key, roomName, lecturerName, sectionKey) {
    if (!occupancy[key]) occupancy[key] = { rooms: new Set(), lecs: new Set(), sectionKeys: new Set() };
    if (roomName) occupancy[key].rooms.add(roomName);
    if (lecturerName) occupancy[key].lecs.add(lecturerName);
    if (sectionKey) occupancy[key].sectionKeys.add(sectionKey);
  }

  // loads and lecturer->section->subjects map
  const lecturerLoad = {};
  const lecturerSectionSubjects = {};
  for (const l of lecturers) { lecturerLoad[l.name] = 0; lecturerSectionSubjects[l.name] = {}; }

  // schedule object
  const schedule = {};
  const deptSectionEvents = [];

  // Build events for each dept->section based on subjects and hours
  for (const dept of departments) {
    schedule[dept.name] = {};
    const sections = (dept.sections && dept.sections.length) ? dept.sections : ['A'];
    for (const sec of sections) {
      schedule[dept.name][sec] = {};
      for (const subj of (dept.subjects||[])) {
        const hours = subj.hoursPerWeek || 3;
        if (subj.type === 'lab' && (config.rules.labsOncePerWeek || subj.labOncePerWeek)) {
          deptSectionEvents.push({
            subject: subj.name, subjectCode: subj.code||'', dept: dept.name, section: sec,
            type: 'lab', assignedLecturer: subj.assignedLecturer||null, remaining: 1, labOncePerWeek: true
          });
        } else {
          for (let i=0;i<hours;i++) {
            deptSectionEvents.push({
              subject: subj.name, subjectCode: subj.code||'', dept: dept.name, section: sec,
              type: subj.type || 'theory', assignedLecturer: subj.assignedLecturer||null, remaining: 1, labOncePerWeek: false
            });
          }
        }
      }
    }
  }

  // Prioritise labs
  deptSectionEvents.sort((a,b) => {
    if (a.type === 'lab' && b.type !== 'lab') return -1;
    if (b.type === 'lab' && a.type !== 'lab') return 1;
    return 0;
  });

  const unassigned = [];

  // Assign events greedily
  for (const ev of deptSectionEvents) {
    let assigned = false;
    for (const key of slotList) {
      const sectionKey = `${ev.dept}|${ev.section}`;

      // Build lecturer candidates
      let candidates = [];
      if (ev.assignedLecturer && lecturerMap[ev.assignedLecturer]) candidates.push(lecturerMap[ev.assignedLecturer]);
      for (const ln in lecturerMap) {
        const L = lecturerMap[ln];
        if ((L.subjectsCanTeach || []).includes(ev.subject) && !candidates.find(c=>c.name===L.name)) candidates.push(L);
      }
      if (!candidates.length) candidates = Object.values(lecturerMap).filter(l => l.department === ev.dept);
      candidates = candidates.filter(l => (lecturerLoad[l.name]||0) < (l.maxHoursPerWeek || 20));

      // apply exclusive rules
      if (config.rules.preventLecturerTeachingTwoSubjectsSameSection) {
        candidates = candidates.filter(l => {
          const sMap = lecturerSectionSubjects[l.name] || {};
          const set = sMap[sectionKey];
          if (!set) return true;
          if (set.has(ev.subject)) return true;
          if (config.rules.exclusiveLecturerPerSection) return false;
          return true;
        });
      }

      if (!candidates.length) continue;
      candidates.sort((a,b)=> (lecturerLoad[a.name]||0) - (lecturerLoad[b.name]||0));
      const chosenLect = candidates[0];

      const room = rooms.find(r => r.type === (ev.type || 'theory') && isFree(key, r.name, chosenLect.name, sectionKey));
      if (!room) continue;
      if (!isFree(key, room.name, chosenLect.name, sectionKey)) continue;

      // Book and record
      book(key, room.name, chosenLect.name, sectionKey);
      lecturerLoad[chosenLect.name] = (lecturerLoad[chosenLect.name]||0) + 1;
      if (!lecturerSectionSubjects[chosenLect.name]) lecturerSectionSubjects[chosenLect.name] = {};
      if (!lecturerSectionSubjects[chosenLect.name][sectionKey]) lecturerSectionSubjects[chosenLect.name][sectionKey] = new Set();
      lecturerSectionSubjects[chosenLect.name][sectionKey].add(ev.subject);

      const [day, slot] = key.split('|');
      schedule[ev.dept][ev.section][key] = {
        subject: ev.subject,
        subjectCode: ev.subjectCode,
        lecturer: chosenLect.name,
        room: room.name,
        day, slot
      };

      assigned = true;
      break;
    }
    if (!assigned) unassigned.push(ev);
  }

  const workload = {};
  for (const ln in lecturerLoad) workload[ln] = lecturerLoad[ln];
  const conflicts = [];
  if (unassigned.length) {
    conflicts.push({ message: `${unassigned.length} events unassigned`, unassigned: unassigned.map(u=>({ dept: u.dept, section: u.section, subject: u.subject })) });
  }

  return { schedule, workload, conflicts };
}

// Route
router.post('/generate-from-config', async (req, res) => {
  try {
    const config = req.body;
    if (!config || !Array.isArray(config.departments) || !Array.isArray(config.lecturers) || !Array.isArray(config.classrooms)) {
      return res.status(400).json({ message: 'Invalid payload. departments, lecturers, classrooms arrays required.' });
    }

    const result = generateFromConfig(config);

    // Save result optionally
    try {
      const tt = new TimetableModel({
        department: "ALL",
        semester: 0,
        schedule: result.schedule,
        createdAt: new Date()
      });
      await tt.save();
      result.timetableId = tt._id;
    } catch (e) {
      console.warn('Could not save timetable:', e.message);
    }

    return res.status(201).json({ message: 'Generated timetable', timetable: result.schedule, workload: result.workload, conflicts: result.conflicts, timetableId: result.timetableId || null });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server error', error: err.message });
  }
});

module.exports = router;
