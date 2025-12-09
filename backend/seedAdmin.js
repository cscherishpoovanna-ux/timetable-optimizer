// seedAdmin.js - create a default admin user

const mongoose = require("mongoose");
const dotenv = require("dotenv");
const bcrypt = require("bcryptjs");
const User = require("./models/User");

dotenv.config();

async function main() {
  try {
    // 1) Connect to DB
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("✅ Connected to MongoDB");

    // 2) Check if admin already exists
    const existing = await User.findOne({ username: "admin" });
    if (existing) {
      console.log("ℹ️ Admin user already exists:", existing.username);
      return;
    }

    // 3) Hash password and create admin
    const hashed = await bcrypt.hash("admin123", 10);

    const admin = await User.create({
      username: "admin",
      password: hashed,
      role: "admin",
      name: "Super Admin",
    });

    console.log("🎉 Admin user created:");
    console.log({
      id: admin._id.toString(),
      username: admin.username,
      role: admin.role,
    });
  } catch (err) {
    console.error("❌ Error seeding admin:", err.message);
  } finally {
    await mongoose.disconnect();
    process.exit(0);
  }
}

main();
