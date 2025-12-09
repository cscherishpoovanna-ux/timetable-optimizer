// src/components/auth/PasswordResetModal.js
import React, { useState, useEffect } from "react";
import "./PasswordResetModal.css";

export default function PasswordResetModal({ onClose }) {
  const [step, setStep] = useState(1);
  const [identifier, setIdentifier] = useState("");

  const [generatedOtp, setGeneratedOtp] = useState("");
  const [otpInput, setOtpInput] = useState("");
  const [otpDigits, setOtpDigits] = useState(Array(6).fill(""));

  const [isMobile, setIsMobile] = useState(false);

  const [newPass, setNewPass] = useState("");
  const [confirmPass, setConfirmPass] = useState("");

  const [error, setError] = useState("");
  const [resendTimer, setResendTimer] = useState(0);

  const [sending, setSending] = useState(false);
  const [verifying, setVerifying] = useState(false);
  const [saving, setSaving] = useState(false);

  // Detect mobile width for OTP UI
  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth <= 640);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  const generateOtp = () => {
    const code = String(Math.floor(100000 + Math.random() * 900000));
    setGeneratedOtp(code);
    setResendTimer(30);
  };

  // Resend countdown
  useEffect(() => {
    if (!resendTimer) return;
    const t = setInterval(
      () => setResendTimer((prev) => (prev > 0 ? prev - 1 : 0)),
      1000
    );
    return () => clearInterval(t);
  }, [resendTimer]);

  const combinedOtp = isMobile ? otpDigits.join("") : otpInput;

  // STEP 1: Send OTP
  const handleIdentifierSubmit = (e) => {
    e.preventDefault();
    if (!identifier.trim()) {
      setError("Please enter your email or username.");
      return;
    }
    setError("");
    setSending(true);

    setTimeout(() => {
      generateOtp(); // demo only
      setSending(false);
      setStep(2);
    }, 600);
  };

  // OTP input handlers (mobile boxes)
  const handleOtpChangeDigit = (index, value) => {
    if (value.length > 1) value = value.slice(-1);
    if (!/^[0-9]?$/.test(value)) return;

    setOtpDigits((prev) => {
      const copy = [...prev];
      copy[index] = value;
      return copy;
    });

    if (value && index < 5) {
      const next = document.getElementById(`otp-box-${index + 1}`);
      next && next.focus();
    }
  };

  const handleOtpKeyDown = (index, e) => {
    if (e.key === "Backspace" && !otpDigits[index] && index > 0) {
      const prev = document.getElementById(`otp-box-${index - 1}`);
      prev && prev.focus();
    }
  };

  // STEP 2: Verify OTP
  const handleOtpSubmit = (e) => {
    e.preventDefault();
    if (!combinedOtp) {
      setError("Please enter the OTP you received.");
      return;
    }
    if (combinedOtp !== generatedOtp) {
      setError("Invalid OTP. Please check and try again.");
      return;
    }
    setError("");
    setVerifying(true);

    setTimeout(() => {
      setVerifying(false);
      setStep(3);
    }, 600);
  };

  // Password strength
  const passwordStrength = () => {
    const p = newPass;
    if (!p) return null;
    let score = 0;
    if (p.length >= 6) score++;
    if (p.length >= 10) score++;
    if (/[A-Z]/.test(p) && /[a-z]/.test(p)) score++;
    if (/[0-9]/.test(p)) score++;
    if (/[^A-Za-z0-9]/.test(p)) score++;

    if (score <= 2) return { label: "Weak", className: "pw-weak" };
    if (score <= 4) return { label: "Medium", className: "pw-medium" };
    return { label: "Strong", className: "pw-strong" };
  };

  // STEP 3: Save new password
  const handlePasswordSubmit = (e) => {
    e.preventDefault();
    if (!newPass || !confirmPass) {
      setError("Please enter and confirm your new password.");
      return;
    }
    if (newPass.length < 6) {
      setError("Password should be at least 6 characters.");
      return;
    }
    if (newPass !== confirmPass) {
      setError("Passwords do not match.");
      return;
    }
    setError("");
    setSaving(true);

    setTimeout(() => {
      setSaving(false);
      setStep(4);
    }, 700);
  };

  const closeAfterSuccess = () => {
    onClose();
  };

  const strength = passwordStrength();

  return (
    <div className="reset-modal-backdrop">
      <div className="reset-modal">
        <div className="reset-modal-header">
          <h2 className="reset-title">
            {step === 1 && "Reset your password"}
            {step === 2 && "Verify OTP"}
            {step === 3 && "Set new password"}
            {step === 4 && "Password reset"}
          </h2>
          <button className="reset-close-btn" onClick={onClose}>
            ✕
          </button>
        </div>

        {step < 4 && (
          <p className="reset-subtitle">
            Secure 2-step verification for your timetable account.
          </p>
        )}

        {error && <div className="reset-error">{error}</div>}

        {/* STEP 1: Email / Username */}
        {step === 1 && (
          <form onSubmit={handleIdentifierSubmit} className="reset-form">
            <label className="reset-label">Email / Username</label>
            <input
              className="reset-input"
              value={identifier}
              onChange={(e) => setIdentifier(e.target.value)}
              placeholder="yourname@college.edu"
            />
            <p className="reset-small">
              We’ll send a one-time password (OTP) to your registered email if
              an account exists.
            </p>
            <div className="reset-actions">
              <button type="submit" className="reset-primary-btn" disabled={sending}>
                {sending ? "Sending..." : "Send OTP"}
              </button>
            </div>
          </form>
        )}

        {/* STEP 2: OTP */}
        {step === 2 && (
          <form onSubmit={handleOtpSubmit} className="reset-form">
            <label className="reset-label">Enter OTP</label>

            {/* Desktop: single field | Mobile: 6 boxes */}
            {!isMobile ? (
              <input
                className="reset-input"
                value={otpInput}
                onChange={(e) =>
                  setOtpInput(e.target.value.replace(/\D/g, ""))
                }
                placeholder="6-digit code"
                maxLength={6}
              />
            ) : (
              <div className="otp-boxes">
                {otpDigits.map((d, index) => (
                  <input
                    key={index}
                    id={`otp-box-${index}`}
                    className="otp-input-box"
                    value={d}
                    maxLength={1}
                    inputMode="numeric"
                    onChange={(e) =>
                      handleOtpChangeDigit(index, e.target.value)
                    }
                    onKeyDown={(e) => handleOtpKeyDown(index, e)}
                  />
                ))}
              </div>
            )}

            <p className="reset-small">
              Demo code:{" "}
              <span className="otp-code-demo">{generatedOtp || "------"}</span>
            </p>

            <div className="reset-actions">
              <button
                type="button"
                className="reset-secondary-btn"
                disabled={resendTimer > 0}
                onClick={() => {
                  if (resendTimer === 0) {
                    generateOtp();
                    setOtpInput("");
                    setOtpDigits(Array(6).fill(""));
                  }
                }}
              >
                {resendTimer > 0
                  ? `Resend in ${resendTimer}s`
                  : "Resend OTP"}
              </button>
              <button
                type="submit"
                className="reset-primary-btn"
                disabled={verifying}
              >
                {verifying ? "Verifying..." : "Verify"}
              </button>
            </div>
          </form>
        )}

        {/* STEP 3: New password */}
        {step === 3 && (
          <form onSubmit={handlePasswordSubmit} className="reset-form">
            <label className="reset-label">New password</label>
            <input
              type="password"
              className="reset-input"
              value={newPass}
              onChange={(e) => setNewPass(e.target.value)}
              placeholder="Enter new password"
            />

            {strength && (
              <div className={`pw-strength ${strength.className}`}>
                Strength: {strength.label}
              </div>
            )}

            <label className="reset-label">Confirm password</label>
            <input
              type="password"
              className="reset-input"
              value={confirmPass}
              onChange={(e) => setConfirmPass(e.target.value)}
              placeholder="Re-enter new password"
            />

            <div className="reset-actions">
              <button
                type="submit"
                className="reset-primary-btn"
                disabled={saving}
              >
                {saving ? "Saving..." : "Save new password"}
              </button>
            </div>
          </form>
        )}

        {/* STEP 4: Success */}
        {step === 4 && (
          <div className="reset-success">
            <div className="reset-success-icon">
              <div className="reset-success-circle" />
              <div className="reset-success-check">✓</div>
            </div>
            <h3>Password reset successfully</h3>
            <p>
              You can now sign in with your new password and continue optimizing
              timetables.
            </p>
            <button className="reset-primary-btn" onClick={closeAfterSuccess}>
              Back to login
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
