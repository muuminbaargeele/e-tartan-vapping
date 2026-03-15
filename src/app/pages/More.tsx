import { Link, useNavigate } from "react-router";
import {
  User,
  Settings,
  Trophy,
  HelpCircle,
  LogOut,
  ChevronRight,
  Shield,
  Bell,
  Gamepad2,
  Star,
  LayoutGrid,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { currentUser } from "../data/mockData";

function MenuItem({
  icon: Icon,
  label,
  sublabel,
  to,
  onClick,
  danger,
  badge,
}: {
  icon: React.ElementType;
  label: string;
  sublabel?: string;
  to?: string;
  onClick?: () => void;
  danger?: boolean;
  badge?: string;
}) {
  const content = (
    <div
      className="flex items-center gap-4 px-4 py-3.5 rounded-xl transition-all hover:opacity-80 active:scale-[0.98]"
      style={{ background: "#0d2818", border: "1px solid #04471c" }}
    >
      <div
        className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
        style={{
          background: danger ? "rgba(239,68,68,0.1)" : "rgba(5,140,66,0.12)",
        }}
      >
        <Icon size={18} style={{ color: danger ? "#ef4444" : "#16db65" }} />
      </div>
      <div className="flex-1 min-w-0">
        <p style={{ color: danger ? "#ef4444" : "white", fontSize: 15, fontWeight: 500 }}>
          {label}
        </p>
        {sublabel && <p style={{ color: "#4a7a5a", fontSize: 12 }}>{sublabel}</p>}
      </div>
      {badge && (
        <span
          className="px-2 py-0.5 rounded-full text-xs font-semibold"
          style={{ background: "rgba(22,219,101,0.15)", color: "#16db65" }}
        >
          {badge}
        </span>
      )}
      <ChevronRight size={16} style={{ color: danger ? "#ef4444" : "#4a7a5a" }} />
    </div>
  );

  if (to) return <Link to={to}>{content}</Link>;
  if (onClick) return <button className="w-full text-left" onClick={onClick}>{content}</button>;
  return content;
}

export default function More() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const totalMatches = currentUser.wins + currentUser.losses + currentUser.draws;
  const winRate = totalMatches > 0 ? Math.round((currentUser.wins / totalMatches) * 100) : 0;

  return (
    <div className="min-h-screen" style={{ background: "#020202" }}>
      {/* Header */}
      <div
        className="px-5 pt-12 pb-5"
        style={{ background: "linear-gradient(180deg, #0d2818 0%, #020202 100%)" }}
      >
        <div className="flex items-center gap-2 mb-4">
          <LayoutGrid size={22} style={{ color: "#16db65" }} />
          <h1 className="text-white" style={{ fontSize: 24, fontWeight: 800 }}>
            More
          </h1>
        </div>

        {/* Profile Card */}
        <Link to="/more/profile">
          <div
            className="rounded-2xl p-4 transition-all hover:opacity-90"
            style={{
              background: "linear-gradient(135deg, #0d2818, #04471c)",
              border: "1px solid rgba(22,219,101,0.25)",
              boxShadow: "0 4px 20px rgba(5,140,66,0.15)",
            }}
          >
            <div className="flex items-center gap-4 mb-4">
              <div
                className="w-16 h-16 rounded-2xl flex items-center justify-center text-2xl font-black shadow-lg"
                style={{
                  background: "linear-gradient(135deg, #058c42, #16db65)",
                  color: "#020202",
                }}
              >
                {user?.username?.[0]?.toUpperCase()}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <h2 className="text-white font-bold" style={{ fontSize: 18 }}>
                    {user?.username}
                  </h2>
                  <Star size={14} fill="#ffaa00" style={{ color: "#ffaa00" }} />
                </div>
                <p style={{ color: "#9ec9aa", fontSize: 13 }}>{user?.email}</p>
                <div className="flex items-center gap-1.5 mt-1">
                  <Gamepad2 size={12} style={{ color: "#4a7a5a" }} />
                  <p style={{ color: "#6b9e7a", fontSize: 12 }}>{user?.efootballUsername}</p>
                </div>
              </div>
              <ChevronRight size={18} style={{ color: "#16db65" }} />
            </div>

            {/* Stats */}
            <div className="grid grid-cols-4 gap-2 pt-3" style={{ borderTop: "1px solid rgba(22,219,101,0.15)" }}>
              {[
                { label: "Wins", value: currentUser.wins, color: "#16db65" },
                { label: "Losses", value: currentUser.losses, color: "#ef4444" },
                { label: "Draws", value: currentUser.draws, color: "#ffaa00" },
                { label: "Win %", value: `${winRate}%`, color: "#16db65" },
              ].map((s) => (
                <div key={s.label} className="text-center">
                  <p style={{ color: s.color, fontSize: 18, fontWeight: 800 }}>{s.value}</p>
                  <p style={{ color: "#6b9e7a", fontSize: 10 }}>{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        </Link>
      </div>

      {/* Menu sections */}
      <div className="px-5 space-y-4 pb-8">
        {/* Account */}
        <div>
          <p className="mb-2" style={{ color: "#4a7a5a", fontSize: 12, fontWeight: 600, textTransform: "uppercase", letterSpacing: 1 }}>
            Account
          </p>
          <div className="space-y-2">
            <MenuItem
              icon={User}
              label="My Profile"
              sublabel="Edit your info and eFootball details"
              to="/more/profile"
            />
            <MenuItem
              icon={Settings}
              label="Settings"
              sublabel="Notifications, preferences and more"
              to="/more/settings"
            />
          </div>
        </div>

        {/* Game */}
        <div>
          <p className="mb-2" style={{ color: "#4a7a5a", fontSize: 12, fontWeight: 600, textTransform: "uppercase", letterSpacing: 1 }}>
            Game
          </p>
          <div className="space-y-2">
            <MenuItem
              icon={Trophy}
              label="My Tournaments"
              sublabel="Tournaments you've joined"
              to="/tournaments"
            />
            <MenuItem
              icon={Bell}
              label="Notifications"
              sublabel="Match alerts and updates"
              badge="3"
            />
          </div>
        </div>

        {/* Support */}
        <div>
          <p className="mb-2" style={{ color: "#4a7a5a", fontSize: 12, fontWeight: 600, textTransform: "uppercase", letterSpacing: 1 }}>
            Support
          </p>
          <div className="space-y-2">
            <MenuItem
              icon={HelpCircle}
              label="Help & FAQ"
              sublabel="Rules, guides and support"
            />
            <MenuItem
              icon={Shield}
              label="Fair Play Rules"
              sublabel="e-tartan code of conduct"
            />
          </div>
        </div>

        {/* App info */}
        <div
          className="rounded-2xl p-4"
          style={{ background: "#0d2818", border: "1px solid #04471c" }}
        >
          <div className="flex items-center gap-3 mb-3">
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center"
              style={{ background: "linear-gradient(135deg, #04471c, #058c42)" }}
            >
              <Gamepad2 size={18} style={{ color: "#16db65" }} />
            </div>
            <div>
              <p className="text-white font-bold" style={{ fontSize: 16 }}>
                e-tartan
              </p>
              <p style={{ color: "#4a7a5a", fontSize: 12 }}>Version 1.0.0</p>
            </div>
          </div>
          <p style={{ color: "#4a7a5a", fontSize: 13, lineHeight: 1.6 }}>
            The premier eFootball tournament platform. Compete, prove your skills, and climb the ranks.
          </p>
        </div>

        {/* Logout */}
        <MenuItem
          icon={LogOut}
          label="Log Out"
          sublabel="Sign out of your account"
          onClick={handleLogout}
          danger
        />
      </div>
    </div>
  );
}
