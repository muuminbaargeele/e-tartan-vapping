import { useState } from "react";
import { Link } from "react-router";
import { Trophy, Users, Calendar, ChevronRight, Search, Star, CheckCircle2 } from "lucide-react";
import { useSpacetime, useTable, TableRow } from "../../lib/spacetime";
import { tournaments as mockTournaments, Tournament } from "../data/mockData";

interface SpacetimeTournament extends TableRow {
  id: string;
  name: string;
  tournamentType: string;
  maxPlayers: number;
  currentPlayers: number;
  startDate: string;
  status: string;
  prize?: string;
  description?: string;
}

function TournamentStatusBadge({ status }: { status: Tournament["status"] }) {
  const cfg = {
    open: { label: "Open to Join", bg: "rgba(22,219,101,0.15)", color: "#16db65", border: "rgba(22,219,101,0.3)" },
    ongoing: { label: "Ongoing", bg: "rgba(255,170,0,0.15)", color: "#ffaa00", border: "rgba(255,170,0,0.3)" },
    completed: { label: "Completed", bg: "rgba(100,100,100,0.12)", color: "#6b7280", border: "rgba(100,100,100,0.2)" },
  };
  const c = cfg[status];
  return (
    <span
      className="px-2.5 py-1 rounded-full text-xs font-semibold"
      style={{ background: c.bg, color: c.color, border: `1px solid ${c.border}` }}
    >
      {c.label}
    </span>
  );
}

function TournamentCard({ tournament, isJoined }: { tournament: Tournament | SpacetimeTournament; isJoined?: boolean }) {
  const t = tournament as Tournament;
  const progress = (t.currentPlayers / t.maxPlayers) * 100;
  const spotsLeft = t.maxPlayers - t.currentPlayers;

  return (
    <Link to={`/tournaments/${t.id}`}>
      <div
        className="rounded-2xl p-4 mb-3 transition-all hover:scale-[1.01] active:scale-[0.99]"
        style={{
          background: "#0d2818",
          border: t.status === "open" ? "1px solid rgba(22,219,101,0.3)" : "1px solid #04471c",
          boxShadow: t.status === "open" ? "0 0 16px rgba(22,219,101,0.08)" : "none",
        }}
      >
        {/* Header */}
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-start gap-3 flex-1 mr-3">
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
              style={{
                background:
                  t.status === "open"
                    ? "linear-gradient(135deg, #04471c, #058c42)"
                    : "#1a2a1f",
              }}
            >
              <Trophy size={18} style={{ color: t.status === "open" ? "#16db65" : "#4a7a5a" }} />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-1.5 mb-0.5">
                {t.isFavorite && (
                  <Star size={12} fill="#ffaa00" style={{ color: "#ffaa00" }} />
                )}
                <h3
                  className="text-white font-bold truncate"
                  style={{ fontSize: 16 }}
                >
                  {t.name}
                </h3>
              </div>
              <div className="flex items-center gap-2">
                <span
                  className="px-2 py-0.5 rounded-md text-xs font-medium capitalize"
                  style={{ background: "#020202", color: "#6b9e7a", border: "1px solid #04471c" }}
                >
                  {t.type}
                </span>
                {isJoined && (
                  <span className="flex items-center gap-1 text-xs" style={{ color: "#058c42" }}>
                    <CheckCircle2 size={11} />
                    Joined
                  </span>
                )}
              </div>
            </div>
          </div>
          <TournamentStatusBadge status={t.status} />
        </div>

        {/* Info row */}
        <div className="flex items-center gap-4 mb-3">
          <div className="flex items-center gap-1.5">
            <Users size={13} style={{ color: "#4a7a5a" }} />
            <span style={{ color: "#9ec9aa", fontSize: 13 }}>
              {t.currentPlayers}/{t.maxPlayers}
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            <Calendar size={13} style={{ color: "#4a7a5a" }} />
            <span style={{ color: "#9ec9aa", fontSize: 13 }}>
              {new Date(t.startDate).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
            </span>
          </div>
          {t.prize && (
            <div className="flex items-center gap-1">
              <span style={{ color: "#ffaa00", fontSize: 13 }}>🏆</span>
              <span style={{ color: "#ffaa00", fontSize: 13, fontWeight: 600 }}>{t.prize}</span>
            </div>
          )}
        </div>

        {/* Progress bar */}
        <div
          className="h-1.5 rounded-full overflow-hidden mb-2"
          style={{ background: "rgba(255,255,255,0.05)" }}
        >
          <div
            className="h-full rounded-full transition-all"
            style={{
              width: `${progress}%`,
              background:
                progress >= 100
                  ? "#4a7a5a"
                  : "linear-gradient(90deg, #058c42, #16db65)",
            }}
          />
        </div>

        <div className="flex items-center justify-between">
          <span style={{ color: "#4a7a5a", fontSize: 12 }}>
            {t.status === "open"
              ? `${spotsLeft} spot${spotsLeft !== 1 ? "s" : ""} left`
              : `${t.currentPlayers} players`}
          </span>
          <div className="flex items-center gap-1" style={{ color: "#16db65", fontSize: 13 }}>
            <span style={{ fontWeight: 600 }}>View</span>
            <ChevronRight size={14} />
          </div>
        </div>
      </div>
    </Link>
  );
}

const TABS = ["All", "Open", "Ongoing", "Completed"] as const;

export default function Tournaments() {
  const [activeTab, setActiveTab] = useState<typeof TABS[number]>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const { isConnected } = useSpacetime();
  const { rows: spacetimeTournaments, isLoading } = useTable<SpacetimeTournament>("tournament");

  const tournaments = isConnected && spacetimeTournaments.length > 0
    ? spacetimeTournaments.map(t => ({
        id: t.id,
        name: t.name,
        type: t.tournamentType as "knockout" | "league",
        maxPlayers: t.maxPlayers,
        currentPlayers: t.currentPlayers,
        startDate: t.startDate,
        status: t.status as "open" | "ongoing" | "completed",
        prize: t.prize,
        description: t.description,
        isFavorite: false,
        joinedByUser: false,
      }))
    : mockTournaments;

  const filtered = tournaments.filter((t) => {
    const matchesTab =
      activeTab === "All" ||
      (activeTab === "Open" && t.status === "open") ||
      (activeTab === "Ongoing" && t.status === "ongoing") ||
      (activeTab === "Completed" && t.status === "completed");
    const matchesSearch = t.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesTab && matchesSearch;
  });

  // Sort: open first, then ongoing, then completed
  const sorted = [...filtered].sort((a, b) => {
    const order = { open: 0, ongoing: 1, completed: 2 };
    return order[a.status] - order[b.status];
  });

  const openCount = tournaments.filter((t) => t.status === "open").length;
  const ongoingCount = tournaments.filter((t) => t.status === "ongoing").length;

  return (
    <div className="min-h-screen" style={{ background: "#020202" }}>
      {/* Header */}
      <div
        className="px-5 pt-12 pb-5"
        style={{ background: "linear-gradient(180deg, #0d2818 0%, #020202 100%)" }}
      >
        <div className="flex items-center gap-3 mb-1">
          <Trophy size={24} style={{ color: "#16db65" }} />
          <h1 className="text-white" style={{ fontSize: 26, fontWeight: 800 }}>
            Tournaments
          </h1>
        </div>
        <p style={{ color: "#6b9e7a", fontSize: 14 }}>
          {openCount} open · {ongoingCount} ongoing
        </p>

        {/* Search */}
        <div className="relative mt-4">
          <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2" style={{ color: "#4a7a5a" }} />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search tournaments..."
            className="w-full pl-11 pr-4 py-3 rounded-xl outline-none"
            style={{ background: "#0d2818", border: "1px solid #04471c", color: "white", fontSize: 15 }}
          />
        </div>
      </div>

      {/* Tabs */}
      <div className="px-5 mb-4">
        <div
          className="flex gap-1 p-1 rounded-xl"
          style={{ background: "#0d2818", border: "1px solid #04471c" }}
        >
          {TABS.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className="flex-1 py-2 rounded-lg text-sm font-medium transition-all"
              style={{
                background: activeTab === tab ? "linear-gradient(135deg, #04471c, #058c42)" : "transparent",
                color: activeTab === tab ? "#16db65" : "#4a7a5a",
              }}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Tournament list */}
      <div className="px-5 pb-6">
        {isLoading ? (
          <div className="text-center py-16">
            <Trophy size={40} style={{ color: "#04471c", margin: "0 auto 12px" }} />
            <p style={{ color: "#4a7a5a", fontSize: 16 }}>Loading tournaments...</p>
          </div>
        ) : sorted.length === 0 ? (
          <div className="text-center py-16">
            <Trophy size={40} style={{ color: "#04471c", margin: "0 auto 12px" }} />
            <p style={{ color: "#4a7a5a", fontSize: 16 }}>No tournaments found</p>
          </div>
        ) : (
          sorted.map((t) => <TournamentCard key={t.id} tournament={t} isJoined={t.joinedByUser} />)
        )}
      </div>
    </div>
  );
}
