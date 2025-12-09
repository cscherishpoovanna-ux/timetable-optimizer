import React, { createContext, useState } from "react";
import { Toaster } from "react-hot-toast";

export const UIContext = createContext();

function UIProvider({ children }) {
  const [loading, setLoading] = useState(false);

  return (
    <UIContext.Provider value={{ loading, setLoading }}>
      {/* Global Toasts */}
      <Toaster position="top-right" />

      {/* Global Loader */}
      {loading && (
        <div style={{
          position: "fixed",
          top: 0, left: 0,
          width: "100%",
          height: "100%",
          background: "rgba(0,0,0,0.4)",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          zIndex: 2000
        }}>
          <div className="loader"></div>
        </div>
      )}

      {children}
    </UIContext.Provider>
  );
}

export default UIProvider;
