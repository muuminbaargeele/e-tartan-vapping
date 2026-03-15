import { useState } from "react";
import { useNavigate } from "react-router";
import { Loader2, Gamepad2, Hash, Swords, CheckCircle2 } from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function CompleteProfile() {
  const { completeProfile, user } = useAuth();
  const navigate = useNavigate();

  const [efootballId, setEfootballId] = useState("");
  const [efootballUsername, setEfootballUsername] = useState(user?.efootballUsername || "");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!efootballId || !efootballUsername) {
      setError("Please fill in all fields.");
      return;
    }
    setError("");
    setLoading(true);
    try {
      await completeProfile(efootballId, efootballUsername);
      navigate("/");
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const steps = [
    { label: "Account Created", done: true },
    { label: "Email Verified", done: true },
    { label: "Complete Profile", done: false, active: true },
  ];

  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center px-6 py-12"
      style={{ background: "linear-gradient(180deg, #020202 0%, #0d2818 100%)" }}
    >
      {/* Logo */}
      <div className="flex flex-col items-center mb-8">
        <div
          className="w-16 h-16 rounded-2xl flex items-center justify-center mb-3 shadow-lg"
          style={{ background: "linear-gradient(135deg, #04471c, #058c42)" }}
        >
          <Swords size={32} color="#16db65" />
        </div>
        <h1 className="text-white" style={{ fontSize: 22, fontWeight: 700 }}>
          e-tartan
        </h1>
      </div>

      {/* Steps */}
      <div className="flex items-center gap-2 mb-8">
        {steps.map((step, i) => (
          <div key={i} className="flex items-center gap-2">
            <div className="flex items-center gap-1.5">
              <div
                className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold"
                style={{
                  background: step.done ? "#058c42" : step.active ? "#04471c" : "#0d2818",
                  border: step.active ? "2px solid #16db65" : step.done ? "2px solid #058c42" : "1px solid #04471c",
                  color: step.done ? "white" : step.active ? "#16db65" : "#4a7a5a",
                }}
              >
                {step.done ? <CheckCircle2 size={14} /> : i + 1}
              </div>
              <span
                style={{
                  fontSize: 12,
                  color: step.done ? "#16db65" : step.active ? "#16db65" : "#4a7a5a",
                  fontWeight: step.active ? 600 : 400,
                }}
              >
                {step.label}
              </span>
            </div>
            {i < steps.length - 1 && (
              <div className="w-6 h-px" style={{ background: "#04471c" }} />
            )}
          </div>
        ))}
      </div>

      <div
        className="w-full max-w-sm rounded-2xl p-6 shadow-2xl"
        style={{ background: "#0d2818", border: "1px solid #04471c" }}
      >
        <div className="flex justify-center mb-5">
          <div
            className="w-16 h-16 rounded-full flex items-center justify-center"
            style={{ background: "rgba(5,140,66,0.15)", border: "2px solid #058c42" }}
          >
            <Gamepad2 size={28} style={{ color: "#16db65" }} />
          </div>
        </div>

        <h2 className="text-white text-center mb-2" style={{ fontSize: 22, fontWeight: 700 }}>
          Complete Your Profile
        </h2>
        <p className="text-center mb-6" style={{ color: "#6b9e7a", fontSize: 14 }}>
          Add your eFootball info to start competing
        </p>

        {/* Account username display */}
        <div
          className="rounded-xl px-4 py-3 mb-4 flex items-center gap-3"
          style={{ background: "#020202", border: "1px solid #04471c" }}
        >
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold"
            style={{ background: "linear-gradient(135deg, #04471c, #058c42)", color: "#16db65" }}
          >
            {user?.username?.[0]?.toUpperCase() || "?"}
          </div>
          <div>
            <p className="text-white" style={{ fontSize: 14, fontWeight: 600 }}>
              {user?.username}
            </p>
            <p style={{ color: "#4a7a5a", fontSize: 12 }}>{user?.email}</p>
          </div>
          <CheckCircle2 size={16} style={{ color: "#16db65", marginLeft: "auto" }} />
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label style={{ color: "#9ec9aa", fontSize: 13 }} className="block mb-1.5">
              eFootball Username
            </label>
            <div className="relative">
              <Gamepad2 size={16} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: "#4a7a5a" }} />
              <input
                type="text"
                value={efootballUsername}
                onChange={(e) => setEfootballUsername(e.target.value)}
                placeholder="Your in-game username"
                className="w-full pl-10 pr-4 py-3 rounded-xl outline-none transition-all"
                style={{ background: "#020202", border: "1px solid #04471c", color: "white", fontSize: 15 }}
                onFocus={(e) => (e.target.style.borderColor = "#058c42")}
                onBlur={(e) => (e.target.style.borderColor = "#04471c")}
              />
            </div>
            <p style={{ color: "#4a7a5a", fontSize: 12 }} className="mt-1">
              Your username shown in eFootball game
            </p>
          </div>

          <div>
            <label style={{ color: "#9ec9aa", fontSize: 13 }} className="block mb-1.5">
              eFootball ID
            </label>
            <div className="relative">
              <Hash size={16} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: "#4a7a5a" }} />
              <input
                type="text"
                value={efootballId}
                onChange={(e) => setEfootballId(e.target.value)}
                placeholder="EF-XXXXXX"
                className="w-full pl-10 pr-4 py-3 rounded-xl outline-none transition-all"
                style={{ background: "#020202", border: "1px solid #04471c", color: "white", fontSize: 15 }}
                onFocus={(e) => (e.target.style.borderColor = "#058c42")}
                onBlur={(e) => (e.target.style.borderColor = "#04471c")}
              />
            </div>
            <p style={{ color: "#4a7a5a", fontSize: 12 }} className="mt-1">
              Your unique eFootball player ID
            </p>
          </div>

          {error && (
            <div
              className="rounded-xl px-4 py-3 text-sm"
              style={{ background: "#2d0a0a", color: "#ff6b6b", border: "1px solid #5a1a1a" }}
            >
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 rounded-xl font-semibold flex items-center justify-center gap-2 transition-all duration-200 hover:opacity-90 active:scale-95"
            style={{ background: "linear-gradient(135deg, #058c42, #16db65)", color: "#020202", fontSize: 16 }}
          >
            {loading ? <Loader2 size={18} className="animate-spin" /> : null}
            {loading ? "Saving..." : "Complete Profile →"}
          </button>
        </form>
      </div>
    </div>
  );
}
