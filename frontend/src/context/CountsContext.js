// src/context/CountsContext.js
import { createContext, useContext, useState, useCallback } from "react";

const CountsContext = createContext();

export function CountsProvider({ children }) {
  const [counts, setCounts] = useState({
    departments: 0,
    lecturers: 0,
    subjects: 0,
    classrooms: 0,
  });

  // Stable function – prevents infinite loops
  const updateCounts = useCallback((callback) => {
    setCounts((prev) => callback(prev));
  }, []);

  return (
    <CountsContext.Provider value={{ counts, updateCounts }}>
      {children}
    </CountsContext.Provider>
  );
}

export function useCounts() {
  return useContext(CountsContext);
}
