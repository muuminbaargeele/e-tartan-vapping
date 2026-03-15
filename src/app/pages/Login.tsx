import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { Eye, EyeOff, Loader2, Lock, Mail, Swords } from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const { login, loginWithSpacetimeAuth, loginAnonymously } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setError("Please fill in all fields.");
      return;
    }
    setError("");
    setLoading(true);
    try {
      await login(email, password);
      navigate("/");
    } catch {
      setError("Invalid credentials. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleGoogle = async () => {
    setGoogleLoading(true);
    try {
      await loginWithSpacetimeAuth();
      navigate("/");
    } finally {
      setGoogleLoading(false);
    }
  };

  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center px-6 py-12"
      style={{ background: "linear-gradient(180deg, #020202 0%, #0d2818 100%)" }}
    >
      {/* Logo */}
      <div className="flex flex-col items-center mb-10">
        <div
          className="w-20 h-20 rounded-2xl flex items-center justify-center mb-4 shadow-lg"
          style={{ background: "linear-gradient(135deg, #04471c, #058c42)" }}
        >
          <Swords size={40} color="#16db65" />
        </div>
        <h1 className="text-white" style={{ fontSize: 28, fontWeight: 700, letterSpacing: 1 }}>
          e-tartan
        </h1>
        <p style={{ color: "#16db65", fontSize: 13 }}>Your eFootball Arena</p>
      </div>

      <div
        className="w-full max-w-sm rounded-2xl p-6 shadow-2xl"
        style={{ background: "#0d2818", border: "1px solid #04471c" }}
      >
        <h2 className="text-white mb-1" style={{ fontSize: 22, fontWeight: 700 }}>
          Welcome back
        </h2>
        <p style={{ color: "#6b9e7a", fontSize: 14 }} className="mb-6">
          Sign in to continue competing
        </p>

        {/* Google Sign In */}
        <button
          onClick={handleGoogle}
          disabled={googleLoading}
          className="w-full flex items-center justify-center gap-3 py-3 rounded-xl mb-3 transition-all duration-200 hover:opacity-90 active:scale-95"
          style={{ background: "#ffffff12", border: "1px solid #04471c", color: "white" }}
        >
          {googleLoading ? (
            <Loader2 size={18} className="animate-spin" />
          ) : (
            <svg width="18" height="18" viewBox="0 0 24 24">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
            </svg>
          )}
          <span style={{ fontSize: 15 }}>Continue with Google</span>
        </button>

        {/* Anonymous Login */}
        <button
          onClick={async () => {
            setLoading(true);
            try {
              await loginAnonymously();
              navigate("/");
            } catch (err: any) {
              setError(err.message || "Guest login failed");
            } finally {
              setLoading(false);
            }
          }}
          disabled={loading}
          className="w-full flex items-center justify-center gap-3 py-3 rounded-xl mb-4 transition-all duration-200 hover:opacity-90 active:scale-95"
          style={{ background: "rgba(22, 219, 101, 0.05)", border: "1px solid #04471c", color: "#16db65" }}
        >
          <span style={{ fontSize: 15 }}>Continue as Guest</span>
        </button>

        {/* Google Error Tip */}
        <p className="text-[10px] text-center mb-4 opacity-50 px-2 leading-tight" style={{ color: "#6b9e7a" }}>
          Google sign-in issues? Ensure redirect URIs match in SpacetimeDB & Google consoles.
        </p>

        <div className="flex items-center gap-3 mb-4">
          <div className="flex-1 h-px" style={{ background: "#04471c" }} />
          <span style={{ color: "#4a7a5a", fontSize: 13 }}>or sign in below</span>
          <div className="flex-1 h-px" style={{ background: "#04471c" }} />
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label style={{ color: "#9ec9aa", fontSize: 13 }} className="block mb-1.5">
              Email
            </label>
            <div className="relative">
              <Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: "#4a7a5a" }} />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                className="w-full pl-10 pr-4 py-3 rounded-xl outline-none transition-all"
                style={{
                  background: "#020202",
                  border: "1px solid #04471c",
                  color: "white",
                  fontSize: 15,
                }}
                onFocus={(e) => (e.target.style.borderColor = "#058c42")}
                onBlur={(e) => (e.target.style.borderColor = "#04471c")}
              />
            </div>
          </div>

          <div>
            <label style={{ color: "#9ec9aa", fontSize: 13 }} className="block mb-1.5">
              Password
            </label>
            <div className="relative">
              <Lock size={16} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: "#4a7a5a" }} />
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-10 pr-12 py-3 rounded-xl outline-none transition-all"
                style={{
                  background: "#020202",
                  border: "1px solid #04471c",
                  color: "white",
                  fontSize: 15,
                }}
                onFocus={(e) => (e.target.style.borderColor = "#058c42")}
                onBlur={(e) => (e.target.style.borderColor = "#04471c")}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2"
                style={{ color: "#4a7a5a" }}
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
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
            className="w-full py-3.5 rounded-xl font-semibold flex items-center justify-center gap-2 transition-all duration-200 hover:opacity-90 active:scale-95 mt-2"
            style={{ background: "linear-gradient(135deg, #058c42, #16db65)", color: "#020202", fontSize: 16 }}
          >
            {loading ? <Loader2 size={18} className="animate-spin" /> : null}
            {loading ? "Signing in..." : "Sign In"}
          </button>
        </form>

        <p className="text-center mt-5" style={{ color: "#6b9e7a", fontSize: 14 }}>
          Don't have an account?{" "}
          <Link to="/signup" style={{ color: "#16db65", fontWeight: 600 }}>
            Sign Up
          </Link>
        </p>
      </div>
    </div>
  );
}
