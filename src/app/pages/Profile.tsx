import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import { ArrowLeft, Gamepad2, Hash, User, Mail, CheckCircle2, Loader2, Edit2, Trophy, Swords } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useSpacetime, useTable, TableRow } from "../../lib/spacetime";
import { currentUser } from "../data/mockData";

interface SpacetimePlayer extends TableRow {
  identity: string;
  username: string;
  email: string;
  efootballUsername: string;
  efootballId: string;
  wins: number;
  losses: number;
  draws: number;
  tournamentsJoined: number;
  country?: string;
}

export default function Profile() {
  const { user, updateProfile } = useAuth();
  const navigate = useNavigate();
  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [form, setForm] = useState({
    username: user?.username || "",
    efootballUsername: user?.efootballUsername || "",
    efootballId: user?.efootballId || "",
  });
  
  const { isConnected } = useSpacetime();
  const { rows: spacetimePlayers, isLoading } = useTable<SpacetimePlayer>("player");

  useEffect(() => {
    if (isConnected && spacetimePlayers.length > 0 && user?.identity) {
      const currentPlayer = spacetimePlayers.find(p => p.identity === user.identity);
      if (currentPlayer) {
        setForm({
          username: currentPlayer.username,
          efootballUsername: currentPlayer.efootballUsername,
          efootballId: currentPlayer.efootballId,
        });
      }
    }
  }, [isConnected, spacetimePlayers, user?.identity]);

  const playerData = isConnected && spacetimePlayers.length > 0 && user?.identity
    ? spacetimePlayers.find(p => p.identity === user.identity)
    : null;

  const statsData = playerData || currentUser;

  const handleSave = async () => {
    setSaving(true);
    await new Promise((r) => setTimeout(r, 700));
    updateProfile({ username: form.username, efootballUsername: form.efootballUsername, efootballId: form.efootballId });
    setSaving(false);
    setSaved(true);
    setEditing(false);
    setTimeout(() => setSaved(false), 3000);
  };

  const totalMatches = statsData.wins + statsData.losses + statsData.draws;
  const winRate = totalMatches > 0 ? Math.round((statsData.wins / totalMatches) * 100) : 0;

  const stats = [
    { label: "Tournaments", value: statsData.tournamentsJoined, icon: Trophy, color: "#ffaa00" },
    { label: "Matches", value: totalMatches, icon: Swords, color: "#16db65" },
    { label: "Wins", value: statsData.wins, icon: CheckCircle2, color: "#16db65" },
    { label: "Win Rate", value: `${winRate}%`, icon: Trophy, color: "#058c42" },
  ];

  return (
    <div className="min-h-screen" style={{ background: "#020202" }}>
      {/* Header */}
      <div
        className="px-5 pt-12 pb-6"
        style={{ background: "linear-gradient(180deg, #0d2818 0%, #020202 100%)" }}
      >
        <div className="flex items-center justify-between mb-6">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2"
            style={{ color: "#6b9e7a" }}
          >
            <ArrowLeft size={18} />
            <span style={{ fontSize: 14 }}>Back</span>
          </button>
          <button
            onClick={() => (editing ? handleSave() : setEditing(true))}
            disabled={saving}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl transition-all"
            style={{
              background: editing ? "linear-gradient(135deg, #058c42, #16db65)" : "rgba(5,140,66,0.12)",
              color: editing ? "#020202" : "#16db65",
              border: editing ? "none" : "1px solid rgba(22,219,101,0.3)",
              fontSize: 14,
              fontWeight: 600,
            }}
          >
            {saving ? (
              <Loader2 size={14} className="animate-spin" />
            ) : editing ? (
              <CheckCircle2 size={14} />
            ) : (
              <Edit2 size={14} />
            )}
            {saving ? "Saving..." : editing ? "Save" : "Edit"}
          </button>
        </div>

        {/* Avatar */}
        <div className="flex flex-col items-center mb-6">
          <div
            className="w-24 h-24 rounded-3xl flex items-center justify-center text-4xl font-black shadow-2xl mb-3"
            style={{
              background: "linear-gradient(135deg, #058c42, #16db65)",
              color: "#020202",
              boxShadow: "0 8px 32px rgba(22,219,101,0.3)",
            }}
          >
            {(form.username || user?.username || "?")[0].toUpperCase()}
          </div>
          <h1 className="text-white" style={{ fontSize: 22, fontWeight: 800 }}>
            {form.username}
          </h1>
          <p style={{ color: "#16db65", fontSize: 14 }}>{form.efootballUsername}</p>
          <p style={{ color: "#4a7a5a", fontSize: 13 }}>{form.efootballId}</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-4 gap-2">
          {stats.map(({ label, value, color }) => (
            <div
              key={label}
              className="rounded-xl p-2.5 text-center"
              style={{ background: "rgba(13,40,24,0.6)", border: "1px solid #04471c" }}
            >
              <p style={{ color, fontSize: 18, fontWeight: 800 }}>{value}</p>
              <p style={{ color: "#4a7a5a", fontSize: 10 }}>{label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Form */}
      <div className="px-5 pt-4 pb-8 space-y-4">
        {saved && (
          <div
            className="rounded-xl px-4 py-3 flex items-center gap-2"
            style={{ background: "rgba(22,219,101,0.08)", border: "1px solid rgba(22,219,101,0.3)" }}
          >
            <CheckCircle2 size={16} style={{ color: "#16db65" }} />
            <span style={{ color: "#16db65", fontSize: 14 }}>Profile updated successfully!</span>
          </div>
        )}

        <div
          className="rounded-2xl p-4"
          style={{ background: "#0d2818", border: "1px solid #04471c" }}
        >
          <h3 className="text-white font-semibold mb-4" style={{ fontSize: 15 }}>
            Account Info
          </h3>

          {[
            { field: "username", label: "Username", icon: User, placeholder: "Your username", editable: true },
            { field: "email", label: "Email", icon: Mail, placeholder: user?.email || "", editable: false },
          ].map(({ field, label, icon: Icon, placeholder, editable }) => (
            <div key={field} className="mb-4">
              <label style={{ color: "#9ec9aa", fontSize: 13 }} className="block mb-1.5">
                {label}
              </label>
              <div className="relative">
                <Icon size={16} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: "#4a7a5a" }} />
                <input
                  type="text"
                  value={field === "email" ? user?.email || "" : form[field as keyof typeof form]}
                  onChange={
                    editable && editing
                      ? (e) => setForm((prev) => ({ ...prev, [field]: e.target.value }))
                      : undefined
                  }
                  readOnly={!editing || !editable}
                  placeholder={placeholder}
                  className="w-full pl-10 pr-4 py-3 rounded-xl outline-none transition-all"
                  style={{
                    background: editing && editable ? "#020202" : "rgba(255,255,255,0.02)",
                    border: editing && editable ? "1px solid #058c42" : "1px solid #04471c",
                    color: editable ? "white" : "#6b9e7a",
                    fontSize: 15,
                    cursor: editing && editable ? "text" : "default",
                  }}
                />
              </div>
            </div>
          ))}
        </div>

        <div
          className="rounded-2xl p-4"
          style={{ background: "#0d2818", border: "1px solid #04471c" }}
        >
          <h3 className="text-white font-semibold mb-4" style={{ fontSize: 15 }}>
            eFootball Info
          </h3>

          {[
            { field: "efootballUsername", label: "eFootball Username", icon: Gamepad2, placeholder: "Your in-game name" },
            { field: "efootballId", label: "eFootball ID", icon: Hash, placeholder: "EF-XXXXXX" },
          ].map(({ field, label, icon: Icon, placeholder }) => (
            <div key={field} className="mb-4">
              <label style={{ color: "#9ec9aa", fontSize: 13 }} className="block mb-1.5">
                {label}
              </label>
              <div className="relative">
                <Icon size={16} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: "#4a7a5a" }} />
                <input
                  type="text"
                  value={form[field as keyof typeof form]}
                  onChange={
                    editing
                      ? (e) => setForm((prev) => ({ ...prev, [field]: e.target.value }))
                      : undefined
                  }
                  readOnly={!editing}
                  placeholder={placeholder}
                  className="w-full pl-10 pr-4 py-3 rounded-xl outline-none transition-all"
                  style={{
                    background: editing ? "#020202" : "rgba(255,255,255,0.02)",
                    border: editing ? "1px solid #058c42" : "1px solid #04471c",
                    color: "white",
                    fontSize: 15,
                    cursor: editing ? "text" : "default",
                  }}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Win/Loss record */}
        <div
          className="rounded-2xl p-4"
          style={{ background: "#0d2818", border: "1px solid #04471c" }}
        >
          <h3 className="text-white font-semibold mb-4" style={{ fontSize: 15 }}>
            Match Record
          </h3>
          {isLoading ? (
            <div className="text-center py-4">
              <Loader2 size={24} className="animate-spin" style={{ color: "#4a7a5a", margin: "0 auto" }} />
            </div>
          ) : (
            <>
              <div className="flex items-center justify-between mb-3">
                <div className="text-center">
                  <p style={{ color: "#16db65", fontSize: 28, fontWeight: 900 }}>{statsData.wins}</p>
                  <p style={{ color: "#4a7a5a", fontSize: 12 }}>Wins</p>
                </div>
                <div className="text-center">
                  <p style={{ color: "#ffaa00", fontSize: 28, fontWeight: 900 }}>{statsData.draws}</p>
                  <p style={{ color: "#4a7a5a", fontSize: 12 }}>Draws</p>
                </div>
                <div className="text-center">
                  <p style={{ color: "#ef4444", fontSize: 28, fontWeight: 900 }}>{statsData.losses}</p>
                  <p style={{ color: "#4a7a5a", fontSize: 12 }}>Losses</p>
                </div>
              </div>

              {/* Win rate bar */}
              <div className="mb-2">
                <div className="flex justify-between mb-1">
                  <span style={{ color: "#6b9e7a", fontSize: 12 }}>Win Rate</span>
                  <span style={{ color: "#16db65", fontSize: 12, fontWeight: 700 }}>{winRate}%</span>
                </div>
                <div className="h-2 rounded-full overflow-hidden" style={{ background: "#04471c" }}>
                  <div
                    className="h-full rounded-full"
                    style={{ width: `${winRate}%`, background: "linear-gradient(90deg, #058c42, #16db65)" }}
                  />
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
