// src/context/AuthContext.js
import React, { createContext, useContext, useState } from "react";
import { db } from "../firebase";
import {
  doc,
  getDoc,
  setDoc,
} from "firebase/firestore";

const USERS = [
  {
    id: 1,
    username: "admin",
    email: "admin@example.com",
    password: "admin123",
    name: "Admin User",
    role: "admin",
  },
  {
    id: 2,
    username: "teacher1",
    email: "teacher1@example.com",
    password: "password1",
    name: "Lecturer A",
    role: "lecturer",
    lecturerDept: "CSE",
    lecturerTitle: "Assistant Professor",
    expertise: "AI, ML",
  },
  {
    id: 3,
    username: "teacher2",
    email: "teacher2@example.com",
    password: "password2",
    name: "Lecturer B",
    role: "lecturer",
    lecturerDept: "ECE",
    lecturerTitle: "Senior Lecturer",
    expertise: "VLSI, Embedded",
  },
  {
    id: 4,
    username: "student1",
    email: "student1@example.com",
    password: "student123",
    name: "Student One",
    role: "student",
    studentDept: "CSE",
    studentSem: "5",
    rollNo: "CSE21CS001",
  },
];

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const localUser = localStorage.getItem("user");
    return localUser ? JSON.parse(localUser) : null;
  });

  // --------- CLOUD HELPERS (Firestore) ---------

  const syncProfileFromCloud = async (baseUser) => {
    try {
      const ref = doc(db, "users", String(baseUser.id));
      const snap = await getDoc(ref);

      if (snap.exists()) {
        const cloudData = snap.data();
        const merged = { ...baseUser, ...cloudData };
        setUser(merged);
        localStorage.setItem("user", JSON.stringify(merged));
      } else {
        // first time – seed Firestore with base user
        await setDoc(ref, {
          name: baseUser.name,
          username: baseUser.username,
          email: baseUser.email,
          role: baseUser.role,
        }, { merge: true });
      }
    } catch (err) {
      console.error("Error syncing profile from Firestore:", err);
    }
  };

  const pushProfileToCloud = async (updatedUser) => {
    try {
      const ref = doc(db, "users", String(updatedUser.id));
      const { password, ...safeData } = updatedUser; // never store password
      await setDoc(ref, safeData, { merge: true });
    } catch (err) {
      console.error("Error saving profile to Firestore:", err);
    }
  };

  // --------- LOGIN ---------

  const login = (input, password) => {
    const clean = input.trim().toLowerCase();

    const found = USERS.find(
      (u) =>
        (u.email.toLowerCase() === clean ||
          u.username.toLowerCase() === clean ||
          u.name.toLowerCase() === clean) &&
        u.password === password
    );

    if (!found) {
      return { success: false, message: "Invalid login details" };
    }

    // Save base user locally immediately
    setUser(found);
    localStorage.setItem("user", JSON.stringify(found));

    // Kick off background cloud sync (no need to await in UI)
    syncProfileFromCloud(found);

    return { success: true, user: found };
  };

  // --------- LOGOUT ---------

  const logout = () => {
    setUser(null);
    localStorage.removeItem("user");
  };

  // --------- UPDATE PROFILE (name, username, email, photo, role fields) ---------

  const updateUserProfile = (updates) => {
    setUser((prev) => {
      if (!prev) return prev;
      const updated = { ...prev, ...updates };
      localStorage.setItem("user", JSON.stringify(updated));
      // also push to Firestore (fire & forget)
      pushProfileToCloud(updated);
      return updated;
    });
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        role: user?.role || null,
        login,
        logout,
        updateUserProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
