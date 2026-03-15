import { useState } from "react";
import { useParams, Link, useNavigate } from "react-router";
import {
  ArrowLeft,
  Trophy,
  Users,
  Calendar,
  ChevronRight,
  Clock,
  CheckCircle2,
  Loader2,
} from "lucide-react";
import {
  getTournamentById,
  getMatchesByTournament,
  leagueTable,
  ramadanKnockoutBracket,
  players,
  CURRENT_USER_ID,
  getTimeUntilDeadline,
  Match,
  BracketRound,
  tournaments,
} from "../data/mockData";

const TABS = ["Overview", "Matches", "Table / Bracket", "Players"] as const;

function MatchRow({ match }: { match: Match }) {
  const isUser = match.player1.id === CURRENT_USER_ID || match.player2.id === CURRENT_USER_ID;
  const isCompleted = match.status === "completed";
  return (
    <Link to={`/matches/${match.id}`}>
      <div
        className="flex items-center justify-between py-3 px-4 rounded-xl mb-2 transition-all hover:opacity-90"
        style={{
          background: isUser ? "rgba(5,140,66,0.08)" : "#020202",
          border: isUser ? "1px solid rgba(5,140,66,0.3)" : "1px solid #04471c",
        }}
      >
        <div className="flex items-center gap-2 flex-1">
          <div
            className="w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold"
            style={{
              background: match.player1.id === CURRENT_USER_ID ? "linear-gradient(135deg,#04471c,#058c42)" : "rgba(255,255,255,0.05)",
              color: match.player1.id === CURRENT_USER_ID ? "#16db65" : "#9ec9aa",
            }}
          >
            {match.player1.username[0]}
          </div>
          <span style={{ color: "white", fontSize: 13, fontWeight: 500 }}>{match.player1.username}</span>
        </div>
        {isCompleted ? (
          <div className="flex items-center gap-2 px-3">
            <span style={{ color: match.winnerId === match.player1.id ? "#16db65" : "white", fontSize: 16, fontWeight: 800 }}>
              {match.score1}
            </span>
            <span style={{ color: "#4a7a5a" }}>-</span>
            <span style={{ color: match.winnerId === match.player2.id ? "#16db65" : "white", fontSize: 16, fontWeight: 800 }}>
              {match.score2}
            </span>
          </div>
        ) : (
          <div className="px-3">
            <span style={{ color: "#16db65", fontSize: 13, fontWeight: 700 }}>VS</span>
          </div>
        )}
        <div className="flex items-center gap-2 flex-1 flex-row-reverse">
          <div
            className="w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold"
            style={{
              background: match.player2.id === CURRENT_USER_ID ? "linear-gradient(135deg,#04471c,#058c42)" : "rgba(255,255,255,0.05)",
              color: match.player2.id === CURRENT_USER_ID ? "#16db65" : "#9ec9aa",
            }}
          >
            {match.player2.username[0]}
          </div>
          <span style={{ color: "white", fontSize: 13, fontWeight: 500, textAlign: "right" }}>{match.player2.username}</span>
        </div>
        <ChevronRight size={14} style={{ color: "#4a7a5a", marginLeft: 8 }} />
      </div>
    </Link>
  );
}

function LeagueTable({ tournamentId }: { tournamentId: string }) {
  const rows = leagueTable;
  return (
    <div className="rounded-2xl overflow-hidden" style={{ border: "1px solid #04471c" }}>
      {/* Header */}
      <div
        className="grid text-xs font-semibold px-3 py-2"
        style={{ background: "#0d2818", color: "#6b9e7a", gridTemplateColumns: "1fr 2.5rem 2.5rem 2.5rem 2.5rem 2.5rem 2.5rem 3rem" }}
      >
        <span>Player</span>
        <span className="text-center">P</span>
        <span className="text-center">W</span>
        <span className="text-center">D</span>
        <span className="text-center">L</span>
        <span className="text-center">GF</span>
        <span className="text-center">GA</span>
        <span className="text-center">PTS</span>
      </div>
      {rows.map((row, i) => (
        <div
          key={row.playerId}
          className="grid items-center px-3 py-2.5"
          style={{
            gridTemplateColumns: "1fr 2.5rem 2.5rem 2.5rem 2.5rem 2.5rem 2.5rem 3rem",
            background:
              row.playerId === CURRENT_USER_ID
                ? "rgba(5,140,66,0.1)"
                : i % 2 === 0 ? "#020202" : "rgba(255,255,255,0.02)",
            borderTop: "1px solid #04471c",
          }}
        >
          <div className="flex items-center gap-2">
            <span style={{ color: "#4a7a5a", fontSize: 12, width: 16 }}>{i + 1}</span>
            <div
              className="w-6 h-6 rounded-md flex items-center justify-center text-xs font-bold"
              style={{
                background: row.playerId === CURRENT_USER_ID ? "linear-gradient(135deg,#04471c,#058c42)" : "rgba(255,255,255,0.05)",
                color: row.playerId === CURRENT_USER_ID ? "#16db65" : "#9ec9aa",
              }}
            >
              {row.playerName[0]}
            </div>
            <span
              style={{ color: row.playerId === CURRENT_USER_ID ? "#16db65" : "white", fontSize: 13, fontWeight: row.playerId === CURRENT_USER_ID ? 700 : 500 }}
            >
              {row.playerName}
            </span>
          </div>
          {[row.played, row.won, row.drawn, row.lost, row.gf, row.ga].map((val, vi) => (
            <span key={vi} className="text-center" style={{ color: "#9ec9aa", fontSize: 13 }}>
              {val}
            </span>
          ))}
          <span className="text-center font-bold" style={{ color: i === 0 ? "#16db65" : "white", fontSize: 14 }}>
            {row.pts}
          </span>
        </div>
      ))}
    </div>
  );
}

function KnockoutBracket({ rounds }: { rounds: BracketRound[] }) {
  return (
    <div className="overflow-x-auto pb-3">
      <div className="flex gap-4" style={{ minWidth: rounds.length * 180 }}>
        {rounds.map((round) => (
          <div key={round.name} className="flex-shrink-0" style={{ width: 170 }}>
            <p
              className="text-center text-xs font-semibold mb-3 py-1.5 rounded-lg"
              style={{ color: "#16db65", background: "rgba(22,219,101,0.08)", border: "1px solid rgba(22,219,101,0.2)" }}
            >
              {round.name}
            </p>
            <div className="space-y-3">
              {round.matches.map((m) => (
                <div
                  key={m.id}
                  className="rounded-xl overflow-hidden"
                  style={{ border: "1px solid #04471c" }}
                >
                  {[
                    { name: m.player1, isWinner: m.winner === m.player1 },
                    { name: m.player2, isWinner: m.winner === m.player2 },
                  ].map((p, pi) => (
                    <div
                      key={pi}
                      className="px-3 py-2 flex items-center justify-between"
                      style={{
                        background:
                          p.name === "TBD"
                            ? "rgba(255,255,255,0.02)"
                            : p.isWinner
                            ? "rgba(22,219,101,0.08)"
                            : "#0d2818",
                        borderBottom: pi === 0 ? "1px solid #04471c" : "none",
                      }}
                    >
                      <div className="flex items-center gap-1.5">
                        {p.name !== "TBD" && (
                          <div
                            className="w-5 h-5 rounded flex items-center justify-center text-xs font-bold"
                            style={{
                              background: p.name === "AliHassan" ? "linear-gradient(135deg,#04471c,#058c42)" : "rgba(255,255,255,0.05)",
                              color: p.name === "AliHassan" ? "#16db65" : "#9ec9aa",
                            }}
                          >
                            {p.name[0]}
                          </div>
                        )}
                        <span
                          style={{
                            color: p.name === "TBD" ? "#4a7a5a" : p.name === "AliHassan" ? "#16db65" : "white",
                            fontSize: 12,
                            fontWeight: 500,
                          }}
                        >
                          {p.name}
                        </span>
                      </div>
                      {p.isWinner && <CheckCircle2 size={12} style={{ color: "#16db65" }} />}
                    </div>
                  ))}
                  {m.status === "scheduled" && (
                    <div
                      className="text-center py-1"
                      style={{ background: "rgba(22,219,101,0.05)", borderTop: "1px solid #04471c" }}
                    >
                      <span style={{ color: "#4a7a5a", fontSize: 10 }}>Upcoming</span>
                    </div>
                  )}
                  {m.status === "pending" && (
                    <div
                      className="text-center py-1"
                      style={{ background: "rgba(255,255,255,0.02)", borderTop: "1px solid #04471c" }}
                    >
                      <span style={{ color: "#4a7a5a", fontSize: 10 }}>Waiting</span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function TournamentDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<typeof TABS[number]>("Overview");
  const [joining, setJoining] = useState(false);
  const [joined, setJoined] = useState(() => {
    const t = getTournamentById(id || "");
    return t?.joinedByUser ?? false;
  });

  const tournament = getTournamentById(id || "");
  if (!tournament) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen" style={{ background: "#020202" }}>
        <p style={{ color: "#4a7a5a" }}>Tournament not found</p>
        <Link to="/tournaments" style={{ color: "#16db65", marginTop: 16 }}>Go back</Link>
      </div>
    );
  }

  const tournamentMatches = getMatchesByTournament(id || "");
  const isOngoing = tournament.status === "ongoing";
  const isOpen = tournament.status === "open";
  const spotsLeft = tournament.maxPlayers - tournament.currentPlayers;

  const handleJoin = async () => {
    setJoining(true);
    await new Promise((r) => setTimeout(r, 800));
    setJoined(true);
    setJoining(false);
  };

  const statusCfg = {
    open: { label: "Open", color: "#16db65", bg: "rgba(22,219,101,0.12)" },
    ongoing: { label: "Ongoing", color: "#ffaa00", bg: "rgba(255,170,0,0.12)" },
    completed: { label: "Completed", color: "#6b7280", bg: "rgba(100,100,100,0.12)" },
  };
  const sc = statusCfg[tournament.status];

  return (
    <div className="min-h-screen" style={{ background: "#020202" }}>
      {/* Header */}
      <div
        className="px-5 pt-12 pb-5"
        style={{ background: "linear-gradient(180deg, #0d2818 0%, #020202 100%)" }}
      >
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 mb-4"
          style={{ color: "#6b9e7a" }}
        >
          <ArrowLeft size={18} />
          <span style={{ fontSize: 14 }}>Back</span>
        </button>

        <div className="flex items-start gap-4 mb-4">
          <div
            className="w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0"
            style={{ background: "linear-gradient(135deg, #04471c, #058c42)", boxShadow: "0 4px 16px rgba(5,140,66,0.3)" }}
          >
            <Trophy size={26} style={{ color: "#16db65" }} />
          </div>
          <div className="flex-1 min-w-0">
            <h1 className="text-white mb-1" style={{ fontSize: 22, fontWeight: 800, lineHeight: 1.2 }}>
              {tournament.name}
            </h1>
            <div className="flex items-center gap-2 flex-wrap">
              <span
                className="px-2.5 py-0.5 rounded-full text-xs font-semibold"
                style={{ background: sc.bg, color: sc.color }}
              >
                {sc.label}
              </span>
              <span
                className="px-2.5 py-0.5 rounded-full text-xs capitalize"
                style={{ background: "#020202", color: "#6b9e7a", border: "1px solid #04471c" }}
              >
                {tournament.type}
              </span>
              {joined && (
                <span className="flex items-center gap-1 text-xs" style={{ color: "#058c42" }}>
                  <CheckCircle2 size={11} /> Joined
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Info grid */}
        <div className="grid grid-cols-3 gap-2 mb-4">
          {[
            { icon: Users, label: "Players", value: `${tournament.currentPlayers}/${tournament.maxPlayers}` },
            {
              icon: Calendar,
              label: "Start Date",
              value: new Date(tournament.startDate).toLocaleDateString("en-US", { month: "short", day: "numeric" }),
            },
            { icon: Trophy, label: "Prize", value: tournament.prize || "—" },
          ].map(({ icon: Icon, label, value }) => (
            <div
              key={label}
              className="rounded-xl p-3 text-center"
              style={{ background: "rgba(13,40,24,0.6)", border: "1px solid #04471c" }}
            >
              <Icon size={16} style={{ color: "#058c42", margin: "0 auto 4px" }} />
              <p className="font-semibold text-white" style={{ fontSize: 13 }}>
                {value}
              </p>
              <p style={{ color: "#4a7a5a", fontSize: 11 }}>{label}</p>
            </div>
          ))}
        </div>

        {/* Join button */}
        {isOpen && !joined && (
          <button
            onClick={handleJoin}
            disabled={joining || spotsLeft === 0}
            className="w-full py-3.5 rounded-xl font-bold flex items-center justify-center gap-2 transition-all hover:opacity-90 active:scale-95"
            style={{ background: "linear-gradient(135deg, #058c42, #16db65)", color: "#020202", fontSize: 16 }}
          >
            {joining ? <Loader2 size={18} className="animate-spin" /> : null}
            {joining ? "Joining..." : spotsLeft === 0 ? "Tournament Full" : `Join Tournament (${spotsLeft} spots left)`}
          </button>
        )}

        {joined && (
          <div
            className="w-full py-3 rounded-xl flex items-center justify-center gap-2"
            style={{ background: "rgba(5,140,66,0.12)", border: "1px solid rgba(5,140,66,0.3)" }}
          >
            <CheckCircle2 size={18} style={{ color: "#16db65" }} />
            <span style={{ color: "#16db65", fontWeight: 600 }}>You've joined this tournament</span>
          </div>
        )}

        {tournament.description && (
          <p className="mt-3" style={{ color: "#6b9e7a", fontSize: 14, lineHeight: 1.6 }}>
            {tournament.description}
          </p>
        )}
      </div>

      {/* Tabs */}
      <div className="px-5 mb-4">
        <div
          className="flex gap-1 p-1 rounded-xl overflow-x-auto"
          style={{ background: "#0d2818", border: "1px solid #04471c" }}
        >
          {TABS.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className="flex-shrink-0 px-3 py-2 rounded-lg text-xs font-medium transition-all"
              style={{
                background: activeTab === tab ? "linear-gradient(135deg, #04471c, #058c42)" : "transparent",
                color: activeTab === tab ? "#16db65" : "#4a7a5a",
                whiteSpace: "nowrap",
              }}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Tab Content */}
      <div className="px-5 pb-8">
        {/* Overview */}
        {activeTab === "Overview" && (
          <div className="space-y-4">
            {/* Recent matches */}
            <div>
              <h3 className="text-white font-semibold mb-3" style={{ fontSize: 16 }}>
                Recent Matches
              </h3>
              {tournamentMatches.slice(0, 4).map((m) => (
                <MatchRow key={m.id} match={m} />
              ))}
            </div>

            {/* Participants preview */}
            <div>
              <h3 className="text-white font-semibold mb-3" style={{ fontSize: 16 }}>
                Participants ({tournament.currentPlayers})
              </h3>
              <div className="flex flex-wrap gap-2">
                {players.slice(0, tournament.currentPlayers > 8 ? 8 : tournament.currentPlayers).map((p) => (
                  <div
                    key={p.id}
                    className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl"
                    style={{ background: "#0d2818", border: "1px solid #04471c" }}
                  >
                    <div
                      className="w-5 h-5 rounded flex items-center justify-center text-xs font-bold"
                      style={{
                        background: p.id === CURRENT_USER_ID ? "linear-gradient(135deg,#04471c,#058c42)" : "rgba(255,255,255,0.05)",
                        color: p.id === CURRENT_USER_ID ? "#16db65" : "#9ec9aa",
                      }}
                    >
                      {p.username[0]}
                    </div>
                    <span style={{ color: p.id === CURRENT_USER_ID ? "#16db65" : "white", fontSize: 12 }}>
                      {p.username}
                    </span>
                  </div>
                ))}
                {tournament.currentPlayers > 8 && (
                  <div
                    className="flex items-center px-3 py-1.5 rounded-xl"
                    style={{ background: "#0d2818", border: "1px solid #04471c", color: "#6b9e7a", fontSize: 12 }}
                  >
                    +{tournament.currentPlayers - 8} more
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Matches */}
        {activeTab === "Matches" && (
          <div>
            {tournamentMatches.length === 0 ? (
              <div className="text-center py-12">
                <Clock size={36} style={{ color: "#04471c", margin: "0 auto 12px" }} />
                <p style={{ color: "#4a7a5a" }}>Matches not started yet</p>
              </div>
            ) : (
              <>
                {["scheduled", "ongoing", "completed"].map((status) => {
                  const filtered = tournamentMatches.filter((m) => m.status === status);
                  if (filtered.length === 0) return null;
                  return (
                    <div key={status} className="mb-5">
                      <p className="mb-2 font-medium capitalize" style={{ color: "#6b9e7a", fontSize: 13 }}>
                        {status}
                      </p>
                      {filtered.map((m) => (
                        <MatchRow key={m.id} match={m} />
                      ))}
                    </div>
                  );
                })}
              </>
            )}
          </div>
        )}

        {/* Table / Bracket */}
        {activeTab === "Table / Bracket" && (
          <div>
            {tournament.type === "league" ? (
              <>
                <h3 className="text-white font-semibold mb-3" style={{ fontSize: 16 }}>
                  League Table
                </h3>
                <LeagueTable tournamentId={id || ""} />
              </>
            ) : (
              <>
                <h3 className="text-white font-semibold mb-3" style={{ fontSize: 16 }}>
                  Knockout Bracket
                </h3>
                <KnockoutBracket rounds={ramadanKnockoutBracket} />
              </>
            )}
          </div>
        )}

        {/* Players */}
        {activeTab === "Players" && (
          <div>
            <h3 className="text-white font-semibold mb-3" style={{ fontSize: 16 }}>
              Players ({tournament.currentPlayers})
            </h3>
            <div className="space-y-2">
              {players.slice(0, tournament.currentPlayers).map((p, i) => (
                <div
                  key={p.id}
                  className="flex items-center gap-3 px-4 py-3 rounded-xl"
                  style={{
                    background: p.id === CURRENT_USER_ID ? "rgba(5,140,66,0.08)" : "#0d2818",
                    border: p.id === CURRENT_USER_ID ? "1px solid rgba(5,140,66,0.3)" : "1px solid #04471c",
                  }}
                >
                  <span style={{ color: "#4a7a5a", fontSize: 12, width: 20 }}>#{i + 1}</span>
                  <div
                    className="w-9 h-9 rounded-xl flex items-center justify-center font-bold text-sm"
                    style={{
                      background: p.id === CURRENT_USER_ID ? "linear-gradient(135deg,#04471c,#058c42)" : "rgba(255,255,255,0.05)",
                      color: p.id === CURRENT_USER_ID ? "#16db65" : "#9ec9aa",
                    }}
                  >
                    {p.username[0]}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold" style={{ color: p.id === CURRENT_USER_ID ? "#16db65" : "white", fontSize: 14 }}>
                      {p.username}
                      {p.id === CURRENT_USER_ID && <span style={{ fontSize: 11, marginLeft: 6, color: "#058c42" }}>(You)</span>}
                    </p>
                    <p style={{ color: "#4a7a5a", fontSize: 12 }}>{p.efootballUsername}</p>
                  </div>
                  <div className="text-right">
                    <p style={{ color: "#16db65", fontSize: 13, fontWeight: 700 }}>{p.wins}W</p>
                    <p style={{ color: "#4a7a5a", fontSize: 11 }}>{p.losses}L</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
