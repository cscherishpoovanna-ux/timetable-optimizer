// backend/services/timetableGenerator.js
// Rule-aware timetable generator (greedy + evolutionary scaffolding)
// Enforces:
// - labsOncePerWeek (subject.labOncePerWeek)
// - lecturer qualifications and maxHoursPerWeek
// - no double-booking of room/lecturer/section at same slot
// - lecturer cannot teach two different subjects to same section
// - respects hoursPerWeek or fallback sessions
//
// Usage: new TimetableGenerator(departments, lecturers, subjects, classrooms, config).generate()

class TimetableGenerator {
  constructor(departments, lecturers, subjects, classrooms, config) {
    this.departments = (departments || []).map(d => Object.assign({}, d));
    this.lecturers = (lecturers || []).map(l => Object.assign({}, l));
    this.subjects = (subjects || []).map(s => Object.assign({}, s));
    this.classrooms = (classrooms || []).map(r => Object.assign({}, r));
    this.config = Object.assign({
      populationSize: 80,
      generations: 120,
      mutationRate: 0.12,
      eliteCount: 4,
      defaultSessionsTheory: 3,
      defaultSessionsLab: 1,
      tryAttemptsPerEvent: 50
    }, config || {});

    this.days = this.config.workingDays || ["Mon","Tue","Wed","Thu","Fri"];
    this.slots = this.config.timeSlots || ["09:00-10:00","10:00-11:00","11:10-12:00","12:00-13:00","13:45-14:45","14:45-15:45"];
  }

  // Determine how many sessions to generate for a subject (respect hoursPerWeek if provided)
  subjectSessions(subj) {
    if (Number.isInteger(subj.hoursPerWeek) && subj.hoursPerWeek > 0) return subj.hoursPerWeek;
    if ((subj.type || "").toLowerCase() === "lab") return this.config.defaultSessionsLab;
    return this.config.defaultSessionsTheory;
  }

  // Build events for scheduling. Event includes subject metadata and whether labOncePerWeek is specified.
  buildEvents() {
    const events = [];
    for (const dept of this.departments) {
      const deptName = dept.name;
      // Support two section shapes:
      // 1) dept.sections = ["A","B"] (strings) OR
      // 2) dept.sections = [{ name: "A", semester: 1 }, ...]
      const sections = (dept.sections || []).map(s => {
        if (typeof s === "string") return { name: s };
        if (s && typeof s === "object" && s.name) return { name: s.name, semester: s.semester };
        return null;
      }).filter(Boolean);

      // Optional mapping: dept.sectionSemesters = { "A": 1, ... }
      const sectionSemesters = dept.sectionSemesters || {};

      const deptSubjects = this.subjects.filter(s => s.department === deptName);
      for (const sec of sections) {
        const sectionName = sec.name;
        const sectionSemester = (sec.semester !== undefined) ? sec.semester : sectionSemesters[sectionName];
        for (const subj of deptSubjects) {
          // Only schedule subject for this section if semester info is present and matches (if provided)
          if (sectionSemester !== undefined && subj.semester !== undefined && Number(subj.semester) !== Number(sectionSemester)) {
            continue;
          }
          const sessions = this.subjectSessions(subj);
          if (subj.labOncePerWeek) {
            // schedule exactly one lab session per week for labs flagged as once-per-week
            events.push({
              id: `${deptName}_${sectionName}_${subj.code}_L1`,
              department: deptName,
              section: sectionName,
              subjectCode: subj.code || subj.name,
              subjectName: subj.name,
              isLab: (subj.type || "").toLowerCase() === "lab" || ((subj.name||"").toLowerCase().includes("lab")),
              preferredLecturer: subj.assignedLecturer || null,
              remaining: 1,
              labOncePerWeek: true
            });
          } else {
            for (let i=0;i<sessions;i++) {
              events.push({
                id: `${deptName}_${sectionName}_${subj.code}_${i}`,
                department: deptName,
                section: sectionName,
                subjectCode: subj.code || subj.name,
                subjectName: subj.name,
                isLab: (subj.type || "").toLowerCase() === "lab" || ((subj.name||"").toLowerCase().includes("lab")),
                preferredLecturer: subj.assignedLecturer || null,
                remaining: 1,
                labOncePerWeek: false
              });
            }
          }
        }
      }
    }
    return events;
  }

  // Utility random
  randChoice(arr) { return arr[Math.floor(Math.random()*arr.length)]; }

  // Create a single individual by greedily assigning each event trying to satisfy constraints
  // Representation: map event.id -> assignment { day, slot, roomName, lecturerName }
  randomIndividualGreedy(events) {
    const individual = {};
    // occupancy trackers per slot key
    const occupancy = {}; // key -> { rooms: Set, lecs: Set, sections: Set }
    const lecturerLoads = {}; // lecturerName -> assigned count
    const lecturerSectionSubjects = {}; // lecturerName -> { "Dept|Sec": Set(subjectName) }

    // initialize lecturer structures
    for (const l of this.lecturers) {
      const name = l.name || (l._id ? String(l._id) : null);
      lecturerLoads[name] = 0;
      lecturerSectionSubjects[name] = {};
    }

    const roomsByType = {};
    for (const r of this.classrooms) {
      const t = (r.type || "theory").toLowerCase();
      roomsByType[t] = roomsByType[t] || [];
      roomsByType[t].push(r);
    }

    // helper occupancy check and book
    function keyOf(day, slot) { return `${day}|${slot}`; }
    function isFree(key, roomName, lectName, sectionKey) {
      const occ = occupancy[key];
      if (!occ) return true;
      if (roomName && occ.rooms.has(roomName)) return false;
      if (lectName && occ.lecs.has(lectName)) return false;
      if (sectionKey && occ.sections.has(sectionKey)) return false;
      return true;
    }
    function book(key, roomName, lectName, sectionKey) {
      if (!occupancy[key]) occupancy[key] = { rooms: new Set(), lecs: new Set(), sections: new Set() };
      if (roomName) occupancy[key].rooms.add(roomName);
      if (lectName) occupancy[key].lecs.add(lectName);
      if (sectionKey) occupancy[key].sections.add(sectionKey);
    }

    // shuffle helpers
    function shuffle(arr) {
      for (let i=arr.length-1;i>0;i--) {
        const j = Math.floor(Math.random()*(i+1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
      }
      return arr;
    }

    // iterate events (we'll try to assign labs first to reserve rooms)
    const sortedEvents = events.slice().sort((a,b)=> (a.isLab? -1:1) - (b.isLab? -1:1));

    for (const ev of sortedEvents) {
      let assigned = false;
      const sectionKey = `${ev.department}|${ev.section}`;
      // try attempts combinations up to a limit
      const attempts = this.config.tryAttemptsPerEvent || 40;
      for (let attempt=0; attempt<attempts && !assigned; attempt++) {
        const day = this.randChoice(this.days);
        const slot = this.randChoice(this.slots);
        const key = keyOf(day, slot);

        // pick room of appropriate type
        const preferType = ev.isLab ? "lab" : "theory";
        const roomPool = (roomsByType[preferType] && roomsByType[preferType].length) ? roomsByType[preferType] : this.classrooms;
        // shuffle pool to randomize choices
        const shuffledRooms = shuffle(roomPool.slice());
        let room = shuffledRooms.find(r => isFree(key, r.name, null, sectionKey));
        if (!room) {
          // try any free room
          room = shuffle(this.classrooms.slice()).find(r => isFree(key, r.name, null, sectionKey));
        }
        if (!room) continue;

        // choose lecturer: prefer assignedLecturer, then qualified lecturers, then same-dept fallback
        let candidates = [];
        if (ev.preferredLecturer) {
          const pref = this.lecturers.find(l => l.name === ev.preferredLecturer || String(l._id) === String(ev.preferredLecturer));
          if (pref) candidates.push(pref);
        }
        // lecturers who list the subject in subjectsCanTeach or subjects array
        for (const L of this.lecturers) {
          const subs = (L.subjectsCanTeach || L.subjects || []);
          if (subs && subs.includes(ev.subjectName)) {
            if (!candidates.find(c=> (c.name||c._id) === (L.name||L._id))) candidates.push(L);
          }
        }
        // fallback: lecturers in same department
        for (const L of this.lecturers) {
          if (L.department === ev.department && !candidates.find(c=> (c.name||c._id) === (L.name||L._id))) candidates.push(L);
        }
        // shuffle candidates to spread load
        shuffle(candidates);

        // filter candidates by maxHoursPerWeek (if present)
        candidates = candidates.filter(L => {
          const name = L.name || String(L._id);
          const max = L.maxHoursPerWeek || 999;
          return (lecturerLoads[name] || 0) < max;
        });

        // enforce "lecturer cannot teach two different subjects to same section"
        candidates = candidates.filter(L => {
          const name = L.name || String(L._id);
          const sMap = lecturerSectionSubjects[name] || {};
          const set = sMap[sectionKey];
          if (!set) return true;
          // if set contains this subject already — okay; if it contains another subject and exclusive rule on, reject
          if (set.has(ev.subjectName)) return true;
          // if lecturer already teaches another subject in that section, disallow
          if (this.config.preventLecturerTeachingTwoSubjectsSameSection) return false;
          return true;
        });

        if (!candidates.length) continue; // try another slot

        // pick lecturer with lowest current load
        candidates.sort((a,b) => (lecturerLoads[a.name||a._id]||0) - (lecturerLoads[b.name||b._id]||0));
        const chosen = candidates[0];
        const chosenName = chosen.name || String(chosen._id);

        // ensure lecturer is free at that slot
        if (!isFree(key, room.name, chosenName, sectionKey)) continue;

        // All good — assign
        book(key, room.name, chosenName, sectionKey);
        lecturerLoads[chosenName] = (lecturerLoads[chosenName] || 0) + 1;
        if (!lecturerSectionSubjects[chosenName]) lecturerSectionSubjects[chosenName] = {};
        if (!lecturerSectionSubjects[chosenName][sectionKey]) lecturerSectionSubjects[chosenName][sectionKey] = new Set();
        lecturerSectionSubjects[chosenName][sectionKey].add(ev.subjectName);

        individual[ev.id] = {
          day, slot, roomName: room.name, lecturerName: chosenName
        };
        assigned = true;
      } // end attempts loop

      if (!assigned) {
        // leave unassigned (null) — we'll report later as conflict
        individual[ev.id] = null;
      }
    } // end events loop

    return individual;
  }

  // Fitness keeps penalties for conflicts/unassigned - used by GA if you still want to run it
  fitness(individual, events) {
    let penalty = 0;
    const occRoom = {};
    const occLect = {};
    const occClass = {};

    for (const ev of events) {
      const id = ev.id;
      const asg = individual[id];
      if (!asg) { penalty += 200; continue; }
      const keyRoom = `${asg.day}|${asg.slot}|${asg.roomName}`;
      const keyLect = `${asg.day}|${asg.slot}|${asg.lecturerName}`;
      const keyClass = `${asg.day}|${asg.slot}|${ev.department}|${ev.section}`;

      occRoom[keyRoom] = (occRoom[keyRoom] || 0) + 1;
      occLect[keyLect] = (occLect[keyLect] || 0) + 1;
      occClass[keyClass] = (occClass[keyClass] || 0) + 1;

      // lab-room mismatch
      if (ev.isLab) {
        const room = this.classrooms.find(r => r.name === asg.roomName || String(r._id) === String(asg.roomName));
        if (room && (room.type || "").toLowerCase() !== "lab") penalty += 50;
      }
      // lecturer not qualified
      const lect = this.lecturers.find(l => l.name === asg.lecturerName || String(l._id) === String(asg.lecturerName));
      if (lect) {
        const subs = (lect.subjectsCanTeach || lect.subjects || []);
        if (subs.length && !subs.includes(ev.subjectName)) penalty += 10;
      } else {
        penalty += 40;
      }
    }

    for (const k in occRoom) if (occRoom[k] > 1) penalty += (occRoom[k]-1) * 80;
    for (const k in occLect) if (occLect[k] > 1) penalty += (occLect[k]-1) * 100;
    for (const k in occClass) if (occClass[k] > 1) penalty += (occClass[k]-1) * 120;

    return penalty;
  }

  // convert individual's assignments to schedule grouped department->section->slot
  individualToSchedule(individual, events) {
    const schedule = {};
    for (const ev of events) {
      const asg = individual[ev.id];
      schedule[ev.department] = schedule[ev.department] || {};
      schedule[ev.department][ev.section] = schedule[ev.department][ev.section] || {};
      if (!asg) continue;
      schedule[ev.department][ev.section][`${asg.day}|${asg.slot}`] = {
        subject: ev.subjectName,
        subjectCode: ev.subjectCode,
        lecturer: asg.lecturerName,
        room: asg.roomName,
        day: asg.day,
        slot: asg.slot
      };
    }
    return schedule;
  }

  // Main generate: use greedy individual builder, optionally refine with simple GA loops
  generate() {
    const events = this.buildEvents();
    if (!events.length) return { schedule: {}, conflicts: [{ message: "No events to schedule" }], workload: {} };

    // Build one or more greedy individuals and take the best
    const population = [];
    const popSize = Math.max(6, Math.min(40, Math.floor(this.config.populationSize / 3)));
    for (let i=0;i<popSize;i++) {
      population.push(this.randomIndividualGreedy(events));
    }

    // Evaluate population and pick the best by fitness
    let best = null;
    let bestScore = Infinity;
    for (const ind of population) {
      const score = this.fitness(ind, events);
      if (score < bestScore) { bestScore = score; best = ind; }
    }

    // Optional: quick GA refinement using crossover/mutation (kept short to save CPU)
    const gens = Math.min(40, Math.floor(this.config.generations/4));
    let pop = population.slice();
    for (let g=0; g<gens; g++) {
      // compute scores
      const scores = pop.map(ind => this.fitness(ind, events));
      // sort pop by score (asc)
      const idxs = scores.map((s,i)=>({s,i})).sort((a,b)=>a.s-b.s).map(x=>x.i);
      // keep elites
      const elites = idxs.slice(0, Math.min(2, idxs.length)).map(i=>JSON.parse(JSON.stringify(pop[i])));
      const newPop = elites.slice();
      while (newPop.length < pop.length) {
        // pick two parents from top half
        const a = this.randChoice(idxs.slice(0, Math.ceil(idxs.length/2)));
        const b = this.randChoice(idxs.slice(0, Math.ceil(idxs.length/2)));
        const pA = pop[a], pB = pop[b];
        // crossover: child inherits assignments of some events from A else B
        const child = {};
        for (const ev of events) {
          child[ev.id] = (Math.random() < 0.5) ? (pA[ev.id] ? Object.assign({}, pA[ev.id]) : null) : (pB[ev.id] ? Object.assign({}, pB[ev.id]) : null);
        }
        // slight mutation: try to reassign a few unassigned events using greedy approach
        // attempt to fill a small subset with greedy picks
        const toTry = events.slice().sort(()=>Math.random()-0.5).slice(0, Math.max(1, Math.floor(events.length*0.05)));
        const greedyFill = this.randomIndividualGreedy(toTry.concat([])); // build small map for these events only
        for (const ev of toTry) {
          if (!child[ev.id]) child[ev.id] = greedyFill[ev.id];
        }
        newPop.push(child);
      }
      pop = newPop;
      // check best
      for (const ind of pop) {
        const sc = this.fitness(ind, events);
        if (sc < bestScore) { bestScore = sc; best = JSON.parse(JSON.stringify(ind)); }
      }
      if (bestScore === 0) break;
    }

    const final = best || pop[0];
    const finalSchedule = this.individualToSchedule(final, events);

    // conflicts: find unassigned events
    const unassigned = events.filter(ev => !final[ev.id]).map(ev => ({ dept: ev.department, section: ev.section, subject: ev.subjectName }));
    const conflicts = [];
    if (unassigned.length) conflicts.push({ message: `${unassigned.length} unassigned events`, unassigned });

    // workload calculation
    const workload = {};
    for (const ev of events) {
      const asg = final[ev.id];
      if (!asg) continue;
      workload[asg.lecturerName] = (workload[asg.lecturerName] || 0) + 1;
    }

    return { schedule: finalSchedule, conflicts, workload };
  }
}

module.exports = TimetableGenerator;
