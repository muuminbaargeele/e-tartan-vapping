import { useState } from "react";
import { Link } from "react-router";
import { CalendarDays, Clock, Trophy, ChevronRight, CheckCircle2, Upload } from "lucide-react";
import { useSpacetime, useTable, TableRow } from "../../lib/spacetime";
import { getUserMatches, getTimeUntilDeadline, CURRENT_USER_ID, Match } from "../data/mockData";

interface SpacetimeMatch extends TableRow {
  id: string;
  tournamentId: string;
  round: number;
  roundName?: string;
  player1Id: string;
  player2Id: string;
  score1?: number;
  score2?: number;
  status: string;
  winnerId?: string;
  player1Screenshot: boolean;
  player2Screenshot: boolean;
  deadline?: string;
}

function MatchCard({ match, players }: { match: Match; players: Map<string, { username: string; efootballUsername: string }> }) {
  const isPlayer1 = match.player1.id === CURRENT_USER_ID;
  const me = isPlayer1 ? match.player1 : match.player2;
  const opponent = isPlayer1 ? match.player2 : match.player1;
  const myScore = isPlayer1 ? match.score1 : match.score2;
  const opponentScore = isPlayer1 ? match.score2 : match.score1;
  const isCompleted = match.status === "completed";
  const isWinner = match.winnerId === CURRENT_USER_ID;
  const isDraw = isCompleted && match.winnerId === undefined;
  const myScreenshot = isPlayer1 ? match.player1Screenshot : match.player2Screenshot;

  const resultColor = isWinner ? "#16db65" : isDraw ? "#ffaa00" : isCompleted ? "#ef4444" : "#16db65";
  const resultLabel = isWinner ? "Won" : isDraw ? "Draw" : isCompleted ? "Lost" : "Upcoming";

  const tournamentName = "Tournament"; // Will be fetched from tournament table

  return (
    <Link to={`/matches/${match.id}`}>
      <div
        className="rounded-2xl p-4 mb-3 transition-all hover:scale-[1.01] active:scale-[0.99]"
        style={{
          background: "#0d2818",
          border: `1px solid ${isCompleted ? (isWinner ? "rgba(22,219,101,0.25)" : isDraw ? "rgba(255,170,0,0.25)" : "rgba(239,68,68,0.2)") : "rgba(22,219,101,0.2)"}`,
        }}
      >
        {/* Tournament + Result badge */}
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-1.5">
            <Trophy size={12} style={{ color: "#058c42" }} />
            <span style={{ color: "#6b9e7a", fontSize: 12 }}>{tournamentName}</span>
            <span style={{ color: "#4a7a5a" }}>•</span>
            <span style={{ color: "#6b9e7a", fontSize: 12 }}>{match.roundName || `Round ${match.round}`}</span>
          </div>
          <span
            className="px-2.5 py-0.5 rounded-full text-xs font-semibold"
            style={{ background: `${resultColor}18`, color: resultColor }}
          >
            {resultLabel}
          </span>
        </div>

        {/* Main match display */}
        <div className="flex items-center gap-3">
          {/* Me */}
          <div className="flex items-center gap-2 flex-1">
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center font-bold"
              style={{ background: "linear-gradient(135deg, #04471c, #058c42)", color: "#16db65", fontSize: 16 }}
            >
              {me.username[0]}
            </div>
            <div>
              <p style={{ color: "#16db65", fontSize: 14, fontWeight: 700 }}>{me.username}</p>
              <p style={{ color: "#4a7a5a", fontSize: 11 }}>{me.efootballUsername}</p>
            </div>
          </div>

          {/* Score */}
          <div className="flex flex-col items-center">
            {isCompleted ? (
              <div className="flex items-center gap-2">
                <span className="font-black text-2xl" style={{ color: isWinner ? "#16db65" : isDraw ? "#ffaa00" : "white" }}>
                  {myScore}
                </span>
                <span style={{ color: "#4a7a5a" }}>-</span>
                <span className="font-black text-2xl" style={{ color: !isWinner && !isDraw ? "#16db65" : "white" }}>
                  {opponentScore}
                </span>
              </div>
            ) : (
              <div
                className="px-3 py-1.5 rounded-xl"
                style={{ background: "rgba(22,219,101,0.08)", border: "1px solid rgba(22,219,101,0.2)" }}
              >
                <span style={{ color: "#16db65", fontSize: 13, fontWeight: 700 }}>VS</span>
              </div>
            )}
          </div>

          {/* Opponent */}
          <div className="flex items-center gap-2 flex-1 flex-row-reverse">
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center font-bold"
              style={{ background: "rgba(255,255,255,0.05)", color: "#9ec9aa", fontSize: 16 }}
            >
              {opponent.username[0]}
            </div>
            <div className="text-right">
              <p style={{ color: "white", fontSize: 14, fontWeight: 700 }}>{opponent.username}</p>
              <p style={{ color: "#4a7a5a", fontSize: 11 }}>{opponent.efootballUsername}</p>
            </div>
          </div>
        </div>

        {/* Footer info */}
        <div className="flex items-center justify-between mt-3 pt-3" style={{ borderTop: "1px solid #04471c" }}>
          {match.status === "scheduled" && match.deadline ? (
            <div className="flex items-center gap-1.5">
              <Clock size={13} style={{ color: "#ffaa00" }} />
              <span style={{ color: "#ffaa00", fontSize: 12 }}>
                {getTimeUntilDeadline(match.deadline)} remaining
              </span>
            </div>
          ) : isCompleted ? (
            <div className="flex items-center gap-1.5">
              {match.winnerId === CURRENT_USER_ID && (
                <CheckCircle2 size={13} style={{ color: "#16db65" }} />
              )}
              <span style={{ color: "#6b9e7a", fontSize: 12 }}>Match completed</span>
            </div>
          ) : (
            <div />
          )}

          {/* Screenshot status */}
          {match.status === "scheduled" && (
            <div className="flex items-center gap-1.5">
              {myScreenshot ? (
                <span className="flex items-center gap-1 text-xs" style={{ color: "#16db65" }}>
                  <CheckCircle2 size={11} /> Screenshot uploaded
                </span>
              ) : (
                <span className="flex items-center gap-1 text-xs" style={{ color: "#ffaa00" }}>
                  <Upload size={11} /> Upload screenshot
                </span>
              )}
            </div>
          )}

          <ChevronRight size={14} style={{ color: "#4a7a5a" }} />
        </div>
      </div>
    </Link>
  );
}

const TABS = ["Upcoming", "Completed"] as const;

export default function MyMatches() {
  const [activeTab, setActiveTab] = useState<typeof TABS[number]>("Upcoming");
  const { isConnected } = useSpacetime();
  const { rows: spacetimeMatches, isLoading: matchesLoading } = useTable<SpacetimeMatch>("match");
  const { rows: spacetimePlayers, isLoading: playersLoading } = useTable<TableRow>("player");

  const mockUserMatches = getUserMatches();

  const playersMap = new Map<string, { username: string; efootballUsername: string }>();
  if (spacetimePlayers.length > 0) {
    spacetimePlayers.forEach((p) => {
      playersMap.set(p.identity as string, {
        username: p.username as string,
        efootballUsername: p.efootballUsername as string,
      });
    });
  }

  const userMatches: Match[] = isConnected && spacetimeMatches.length > 0
    ? spacetimeMatches
        .filter((m) => m.player1Id === CURRENT_USER_ID || m.player2Id === CURRENT_USER_ID)
        .map((m) => {
          const p1 = playersMap.get(m.player1Id) || { username: "Player 1", efootballUsername: "EF1" };
          const p2 = playersMap.get(m.player2Id) || { username: "Player 2", efootballUsername: "EF2" };
          return {
            id: m.id,
            tournamentId: m.tournamentId,
            tournamentName: "Tournament",
            round: m.round,
            roundName: m.roundName,
            player1: { id: m.player1Id, ...p1 },
            player2: { id: m.player2Id, ...p2 },
            status: m.status as "scheduled" | "ongoing" | "completed",
            deadline: m.deadline,
            score1: m.score1,
            score2: m.score2,
            winnerId: m.winnerId,
            player1Screenshot: m.player1Screenshot,
            player2Screenshot: m.player2Screenshot,
          };
        })
    : mockUserMatches;

  const upcomingMatches = userMatches.filter((m) => m.status !== "completed");
  const completedMatches = userMatches.filter((m) => m.status === "completed");

  const displayed = activeTab === "Upcoming" ? upcomingMatches : completedMatches;

  // Stats
  const wins = completedMatches.filter((m) => m.winnerId === CURRENT_USER_ID).length;
  const losses = completedMatches.filter((m) => m.winnerId && m.winnerId !== CURRENT_USER_ID).length;
  const draws = completedMatches.filter((m) => m.winnerId === undefined && m.status === "completed").length;

  const isLoading = isConnected && (matchesLoading || playersLoading);

  return (
    <div className="min-h-screen" style={{ background: "#020202" }}>
      {/* Header */}
      <div
        className="px-5 pt-12 pb-5"
        style={{ background: "linear-gradient(180deg, #0d2818 0%, #020202 100%)" }}
      >
        <div className="flex items-center gap-3 mb-1">
          <CalendarDays size={24} style={{ color: "#16db65" }} />
          <h1 className="text-white" style={{ fontSize: 26, fontWeight: 800 }}>
            My Matches
          </h1>
        </div>
        <p style={{ color: "#6b9e7a", fontSize: 14 }}>
          {upcomingMatches.length} upcoming · {completedMatches.length} completed
        </p>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-2 mt-4">
          {[
            { label: "Wins", value: wins, color: "#16db65" },
            { label: "Draws", value: draws, color: "#ffaa00" },
            { label: "Losses", value: losses, color: "#ef4444" },
          ].map((s) => (
            <div
              key={s.label}
              className="rounded-xl p-3 text-center"
              style={{ background: "rgba(13,40,24,0.6)", border: "1px solid #04471c" }}
            >
              <p style={{ color: s.color, fontSize: 22, fontWeight: 800 }}>{s.value}</p>
              <p style={{ color: "#6b9e7a", fontSize: 11 }}>{s.label}</p>
            </div>
          ))}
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
              className="flex-1 py-2.5 rounded-lg font-medium transition-all relative"
              style={{
                background: activeTab === tab ? "linear-gradient(135deg, #04471c, #058c42)" : "transparent",
                color: activeTab === tab ? "#16db65" : "#4a7a5a",
                fontSize: 14,
              }}
            >
              {tab}
              {tab === "Upcoming" && upcomingMatches.length > 0 && (
                <span
                  className="absolute -top-1 -right-1 w-4 h-4 rounded-full flex items-center justify-center text-xs font-bold"
                  style={{ background: "#16db65", color: "#020202", fontSize: 10 }}
                >
                  {upcomingMatches.length}
                </span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Match list */}
      <div className="px-5 pb-6">
        {isLoading ? (
          <div className="text-center py-16">
            <CalendarDays size={40} style={{ color: "#04471c", margin: "0 auto 12px" }} />
            <p style={{ color: "#4a7a5a", fontSize: 16 }}>Loading matches...</p>
          </div>
        ) : displayed.length === 0 ? (
          <div className="text-center py-16">
            <CalendarDays size={40} style={{ color: "#04471c", margin: "0 auto 12px" }} />
            <p style={{ color: "#4a7a5a", fontSize: 16 }}>
              {activeTab === "Upcoming" ? "No upcoming matches" : "No completed matches yet"}
            </p>
            {activeTab === "Upcoming" && (
              <p style={{ color: "#4a7a5a", fontSize: 14, marginTop: 8 }}>
                Join a tournament to get assigned matches
              </p>
            )}
          </div>
        ) : (
          displayed.map((m) => <MatchCard key={m.id} match={m} players={playersMap} />)
        )}
      </div>
    </div>
  );
}
