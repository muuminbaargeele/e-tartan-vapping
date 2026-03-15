import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router";
import { Loader2, Mail, Swords, CheckCircle2 } from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function Verify() {
  const { verify, user, logout } = useAuth();
  const navigate = useNavigate();
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [resendCooldown, setResendCooldown] = useState(30);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    if (resendCooldown > 0) {
      const timer = setTimeout(() => setResendCooldown((c) => c - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [resendCooldown]);

  const handleChange = (index: number, value: string) => {
    if (!/^\d*$/.test(value)) return;
    const newOtp = [...otp];
    newOtp[index] = value.slice(-1);
    setOtp(newOtp);
    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent) => {
    const pasted = e.clipboardData.getData("text").slice(0, 6).split("");
    const newOtp = [...otp];
    pasted.forEach((char, i) => {
      if (/\d/.test(char) && i < 6) newOtp[i] = char;
    });
    setOtp(newOtp);
  };

  const handleVerify = async () => {
    const code = otp.join("");
    if (code.length < 6) {
      setError("Please enter the complete 6-digit code.");
      return;
    }
    setError("");
    setLoading(true);
    try {
      await verify(code);
      navigate("/complete-profile");
    } catch {
      setError("Invalid code. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleResend = () => {
    setResendCooldown(30);
    setOtp(["", "", "", "", "", ""]);
    inputRefs.current[0]?.focus();
  };

  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center px-6 py-12"
      style={{ background: "linear-gradient(180deg, #020202 0%, #0d2818 100%)" }}
    >
      <div className="flex flex-col items-center mb-8">
        <div
          className="w-16 h-16 rounded-2xl flex items-center justify-center mb-3 shadow-lg"
          style={{ background: "linear-gradient(135deg, #04471c, #058c42)" }}
        >
          <Swords size={32} color="#16db65" />
        </div>
      </div>

      <div
        className="w-full max-w-sm rounded-2xl p-6 shadow-2xl"
        style={{ background: "#0d2818", border: "1px solid #04471c" }}
      >
        {/* Email icon */}
        <div className="flex justify-center mb-5">
          <div
            className="w-16 h-16 rounded-full flex items-center justify-center"
            style={{ background: "rgba(5,140,66,0.15)", border: "2px solid #058c42" }}
          >
            <Mail size={28} style={{ color: "#16db65" }} />
          </div>
        </div>

        <h2 className="text-white text-center mb-2" style={{ fontSize: 22, fontWeight: 700 }}>
          Verify Your Email
        </h2>
        <p className="text-center mb-1" style={{ color: "#6b9e7a", fontSize: 14 }}>
          We sent a 6-digit code to
        </p>
        <p className="text-center mb-6" style={{ color: "#16db65", fontSize: 14, fontWeight: 600 }}>
          {user?.email || "your email"}
        </p>

        {/* OTP Input */}
        <div className="flex gap-2 justify-center mb-6">
          {otp.map((digit, i) => (
            <input
              key={i}
              ref={(el) => { inputRefs.current[i] = el; }}
              type="text"
              inputMode="numeric"
              maxLength={1}
              value={digit}
              onChange={(e) => handleChange(i, e.target.value)}
              onKeyDown={(e) => handleKeyDown(i, e)}
              onPaste={i === 0 ? handlePaste : undefined}
              className="w-12 h-12 text-center rounded-xl outline-none transition-all text-white"
              style={{
                background: "#020202",
                border: digit ? "2px solid #058c42" : "1px solid #04471c",
                fontSize: 20,
                fontWeight: 700,
              }}
              onFocus={(e) => (e.target.style.borderColor = "#16db65")}
              onBlur={(e) => (e.target.style.borderColor = digit ? "#058c42" : "#04471c")}
            />
          ))}
        </div>

        {/* Hint: use 123456 for demo */}
        <div
          className="rounded-xl px-4 py-2.5 mb-4 flex items-center gap-2"
          style={{ background: "rgba(22,219,101,0.08)", border: "1px solid rgba(22,219,101,0.2)" }}
        >
          <CheckCircle2 size={14} style={{ color: "#16db65", flexShrink: 0 }} />
          <span style={{ color: "#9ec9aa", fontSize: 12 }}>
            Demo: use code <strong style={{ color: "#16db65" }}>123456</strong>
          </span>
        </div>

        {error && (
          <div
            className="rounded-xl px-4 py-3 text-sm mb-4"
            style={{ background: "#2d0a0a", color: "#ff6b6b", border: "1px solid #5a1a1a" }}
          >
            {error}
          </div>
        )}

        <button
          onClick={handleVerify}
          disabled={loading || otp.join("").length < 6}
          className="w-full py-3.5 rounded-xl font-semibold flex items-center justify-center gap-2 transition-all duration-200 hover:opacity-90 active:scale-95 disabled:opacity-50"
          style={{ background: "linear-gradient(135deg, #058c42, #16db65)", color: "#020202", fontSize: 16 }}
        >
          {loading ? <Loader2 size={18} className="animate-spin" /> : null}
          {loading ? "Verifying..." : "Verify Account"}
        </button>

        <div className="flex items-center justify-between mt-5">
          <span style={{ color: "#6b9e7a", fontSize: 13 }}>
            Didn't receive code?
          </span>
          <button
            onClick={handleResend}
            disabled={resendCooldown > 0}
            style={{
              color: resendCooldown > 0 ? "#4a7a5a" : "#16db65",
              fontSize: 13,
              fontWeight: 600,
            }}
          >
            {resendCooldown > 0 ? `Resend in ${resendCooldown}s` : "Resend Code"}
          </button>
        </div>

        <button
          onClick={() => { logout(); navigate("/login"); }}
          className="w-full text-center mt-4"
          style={{ color: "#4a7a5a", fontSize: 13 }}
        >
          Use a different account
        </button>
      </div>
    </div>
  );
}
