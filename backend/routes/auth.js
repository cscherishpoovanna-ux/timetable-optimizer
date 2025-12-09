// backend/routes/auth.js
const express = require("express");
const router = express.Router();

// DEMO USER DATABASE
// Replace later with MongoDB or SQL
const USERS = [
  {
    id: 1,
    name: "Admin User",
    email: "admin@example.com",
    username: "admin",
    password: "admin123",
    role: "admin"
  },
  {
    id: 2,
    name: "Lecturer Anita",
    email: "anita@college.edu",
    username: "anita",
    password: "lect123",
    role: "lecturer"
  },
  {
    id: 3,
    name: "Lecturer Kiran",
    email: "kiran@college.edu",
    username: "kiran",
    password: "lect456",
    role: "lecturer"
  }
];

// LOGIN API
router.post("/login", (req, res) => {
  const { username, password } = req.body;

  const user = USERS.find(
    (u) =>
      (u.username === username || u.email === username) &&
      u.password === password
  );

  if (!user) {
    return res.status(401).json({ error: "Invalid login" });
  }

  return res.json({
    user: {
      id: user.id,
      name: user.name,
      role: user.role,
      email: user.email,
    },
    token: "demo-token-" + user.role + "-" + user.id
  });
});

module.exports = router;
