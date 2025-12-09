// src/components/auth/LoginAssistant.js
import React, { useState } from "react";

const initialMessages = [
  {
    from: "bot",
    text: "Hi! I’m your AI helper. I can guide you with login issues, password reset, or how this timetable system works.",
  },
];

export default function LoginAssistant({ onClose }) {
  const [messages, setMessages] = useState(initialMessages);
  const [input, setInput] = useState("");

  const addMessage = (from, text) => {
    setMessages((prev) => [...prev, { from, text }]);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMsg = input.trim();
    addMessage("user", userMsg);
    setInput("");

    let reply =
      "Thanks! For detailed help, please contact your administrator or IT support.";

    if (/password|reset/i.test(userMsg)) {
      reply =
        "To reset your password, click ‘Forgot username or password?’ or use the OTP reset option.";
    } else if (/login|sign in|cant/i.test(userMsg)) {
      reply =
        "Check your username/password and ensure Caps Lock is off. If problems continue, contact admin.";
    } else if (/timetable|schedule/i.test(userMsg)) {
      reply =
        "After logging in, open Dashboard → Generate to create optimized timetables.";
    }

    setTimeout(() => addMessage("bot", reply), 500);
  };

  return (
    <div className="ai-assistant-panel">
      <div className="ai-assistant-header">
        <div>
          <div className="ai-assistant-title">AI Assistant</div>
          <div className="ai-assistant-sub">Login & portal help</div>
        </div>
        <button className="ai-assistant-close" onClick={onClose}>
          ✕
        </button>
      </div>

      <div className="ai-assistant-body">
        {messages.map((m, i) => (
          <div key={i} className={`assistant-message ${m.from}`}>
            {m.text}
          </div>
        ))}
      </div>

      <form className="ai-assistant-footer" onSubmit={handleSubmit}>
        <input
          className="assistant-input"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask about login, password, timetable..."
        />
        <button className="assistant-send-btn">➤</button>
      </form>
    </div>
  );
}
