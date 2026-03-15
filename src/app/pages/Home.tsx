import { Link } from "react-router";
import { Trophy, Clock, ChevronRight, Swords, Star, CircleDot } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import {
  matches,
  tournaments,
  CURRENT_USER_ID,
  getTimeUntilDeadline,
  Match,
  Tournament,
} from "../data/mockData";

function StatusBadge({ status }: { status: string }) {
  const cfg: Record<string, { label: string; bg: string; color: string }> = {
    scheduled: { label: "Scheduled", bg: "rgba(5,140,66,0.15)", color: "#16db65" },
    ongoing: { label: "Ongoing", bg: "rgba(255,170,0,0.15)", color: "#ffaa00" },
    completed: { label: "Completed", bg: "rgba(100,100,100,0.2)", color: "#9ca3af" },
  };
  const c = cfg[status] || cfg.scheduled;
  return (
    <span
      className="px-2 py-0.5 rounded-full text-xs font-medium"
      style={{ background: c.bg, color: c.color }}
    >
      {c.label}
    </span>
  );
}

function MatchCard({ match }: { match: Match }) {
  const isUser = match.player1.id === CURRENT_USER_ID || match.player2.id === CURRENT_USER_ID;
  const isCompleted = match.status === "completed";

  return (
    <Link to={`/matches/${match.id}`}>
      <div
        className="rounded-2xl p-4 mb-3 transition-all hover:scale-[1.01] active:scale-[0.99]"
        style={{
          background: "#0d2818",
          border: isUser ? "1px solid #058c42" : "1px solid #04471c",
          boxShadow: isUser ? "0 0 12px rgba(5,140,66,0.15)" : "none",
        }}
      >
        {/* Tournament + Round */}
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-1.5">
            <Trophy size={12} style={{ color: "#058c42" }} />
            <span style={{ color: "#6b9e7a", fontSize: 12 }}>{match.tournamentName}</span>
            <span style={{ color: "#04471c" }}>•</span>
            <span style={{ color: "#6b9e7a", fontSize: 12 }}>{match.roundName || `Round ${match.round}`}</span>
          </div>
          <StatusBadge status={match.status} />
        </div>

        {/* Players vs Score */}
        <div className="flex items-center justify-between">
          {/* Player 1 */}
          <div className="flex items-center gap-2 flex-1">
            <div
              className="w-9 h-9 rounded-xl flex items-center justify-center text-sm font-bold"
              style={{
                background: match.player1.id === CURRENT_USER_ID
                  ? "linear-gradient(135deg, #04471c, #058c42)"
                  : "rgba(255,255,255,0.05)",
                color: match.player1.id === CURRENT_USER_ID ? "#16db65" : "#9ec9aa",
              }}
            >
              {match.player1.username[0].toUpperCase()}
            </div>
            <div>
              <p
                className="font-semibold"
                style={{ color: match.player1.id === CURRENT_USER_ID ? "#16db65" : "white", fontSize: 14 }}
              >
                {match.player1.username}
              </p>
              <p style={{ color: "#4a7a5a", fontSize: 11 }}>{match.player1.efootballUsername}</p>
            </div>
          </div>

          {/* Score / VS */}
          <div className="flex flex-col items-center px-3">
            {isCompleted ? (
              <div className="flex items-center gap-2">
                <span
                  className="text-xl font-black"
                  style={{
                    color: match.winnerId === match.player1.id ? "#16db65" : match.winnerId === undefined ? "#ffaa00" : "white",
                  }}
                >
                  {match.score1}
                </span>
                <span style={{ color: "#4a7a5a", fontSize: 14 }}>-</span>
                <span
                  className="text-xl font-black"
                  style={{
                    color: match.winnerId === match.player2.id ? "#16db65" : match.winnerId === undefined ? "#ffaa00" : "white",
                  }}
                >
                  {match.score2}
                </span>
              </div>
            ) : (
              <div
                className="px-3 py-1 rounded-lg"
                style={{ background: "rgba(22,219,101,0.08)", border: "1px solid rgba(22,219,101,0.2)" }}
              >
                <span style={{ color: "#16db65", fontSize: 13, fontWeight: 700 }}>VS</span>
              </div>
            )}
            {!isCompleted && match.deadline && (
              <div className="flex items-center gap-1 mt-1.5">
                <Clock size={10} style={{ color: "#4a7a5a" }} />
                <span style={{ color: "#4a7a5a", fontSize: 10 }}>{getTimeUntilDeadline(match.deadline)}</span>
              </div>
            )}
          </div>

          {/* Player 2 */}
          <div className="flex items-center gap-2 flex-1 flex-row-reverse">
            <div
              className="w-9 h-9 rounded-xl flex items-center justify-center text-sm font-bold"
              style={{
                background: match.player2.id === CURRENT_USER_ID
                  ? "linear-gradient(135deg, #04471c, #058c42)"
                  : "rgba(255,255,255,0.05)",
                color: match.player2.id === CURRENT_USER_ID ? "#16db65" : "#9ec9aa",
              }}
            >
              {match.player2.username[0].toUpperCase()}
            </div>
            <div className="text-right">
              <p
                className="font-semibold"
                style={{ color: match.player2.id === CURRENT_USER_ID ? "#16db65" : "white", fontSize: 14 }}
              >
                {match.player2.username}
              </p>
              <p style={{ color: "#4a7a5a", fontSize: 11 }}>{match.player2.efootballUsername}</p>
            </div>
          </div>
        </div>

        {/* User match indicator */}
        {isUser && (
          <div className="mt-3 pt-3 flex items-center gap-1.5" style={{ borderTop: "1px solid #04471c" }}>
            <CircleDot size={12} style={{ color: "#16db65" }} />
            <span style={{ color: "#16db65", fontSize: 12 }}>Your match</span>
            {!isCompleted && (
              <span style={{ color: "#4a7a5a", fontSize: 12, marginLeft: "auto" }}>
                Tap to view →
              </span>
            )}
            {isCompleted && match.winnerId === CURRENT_USER_ID && (
              <span style={{ color: "#16db65", fontSize: 12, marginLeft: "auto", fontWeight: 600 }}>
                ✓ You won
              </span>
            )}
          </div>
        )}
      </div>
    </Link>
  );
}

function TournamentSection({ tournament, sectionMatches }: { tournament: Tournament; sectionMatches: Match[] }) {
  const statusCfg: Record<string, { label: string; color: string }> = {
    open: { label: "Open", color: "#16db65" },
    ongoing: { label: "Ongoing", color: "#ffaa00" },
    completed: { label: "Completed", color: "#9ca3af" },
  };
  const s = statusCfg[tournament.status];

  return (
    <div className="mb-6">
      <Link to={`/tournaments/${tournament.id}`}>
        <div
          className="flex items-center justify-between px-4 py-3 rounded-xl mb-3 transition-all hover:opacity-90"
          style={{ background: "#0d2818", border: "1px solid #04471c" }}
        >
          <div className="flex items-center gap-2">
            {tournament.isFavorite && <Star size={14} fill="#ffaa00" style={{ color: "#ffaa00" }} />}
            <Trophy size={14} style={{ color: "#058c42" }} />
            <span className="text-white font-semibold" style={{ fontSize: 15 }}>
              {tournament.name}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 rounded-full text-xs" style={{ background: "rgba(22,219,101,0.1)", color: s.color }}>
              {s.label}
            </span>
            <ChevronRight size={14} style={{ color: "#4a7a5a" }} />
          </div>
        </div>
      </Link>
      {sectionMatches.map((m) => (
        <MatchCard key={m.id} match={m} />
      ))}
      {sectionMatches.length === 0 && (
        <div className="text-center py-4" style={{ color: "#4a7a5a", fontSize: 13 }}>
          No recent matches in this tournament
        </div>
      )}
    </div>
  );
}

export default function Home() {
  const { user } = useAuth();

  // Group matches by tournament, favorites first
  const favTournaments = tournaments.filter((t) => t.isFavorite && t.joinedByUser);
  const otherJoinedTournaments = tournaments.filter((t) => !t.isFavorite && t.joinedByUser);

  const getMatchesForTournament = (tid: string) =>
    matches.filter((m) => m.tournamentId === tid).slice(0, 3);

  // Upcoming user matches count
  const upcomingUserMatches = matches.filter(
    (m) =>
      (m.player1.id === CURRENT_USER_ID || m.player2.id === CURRENT_USER_ID) &&
      m.status === "scheduled"
  ).length;

  return (
    <div className="min-h-screen" style={{ background: "#020202" }}>
      {/* Header */}
      <div
        className="px-5 pt-12 pb-5"
        style={{ background: "linear-gradient(180deg, #0d2818 0%, #020202 100%)" }}
      >
        <div className="flex items-center justify-between mb-4">
          <div>
            <p style={{ color: "#6b9e7a", fontSize: 13 }}>Good day,</p>
            <h1 className="text-white" style={{ fontSize: 24, fontWeight: 800, letterSpacing: 0.5 }}>
              {user?.username} <span style={{ color: "#16db65" }}>⚽</span>
            </h1>
          </div>
          <Link to="/more/profile">
            <div
              className="w-11 h-11 rounded-2xl flex items-center justify-center text-lg font-bold shadow-lg"
              style={{ background: "linear-gradient(135deg, #04471c, #058c42)", color: "#16db65" }}
            >
              {user?.username?.[0]?.toUpperCase()}
            </div>
          </Link>
        </div>

        {/* Quick stats */}
        <div className="grid grid-cols-3 gap-2">
          {[
            { label: "Upcoming", value: upcomingUserMatches, color: "#16db65" },
            { label: "Tournaments", value: favTournaments.length + otherJoinedTournaments.length, color: "#ffaa00" },
            { label: "Wins", value: "8", color: "#16db65" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-xl p-3 text-center"
              style={{ background: "rgba(13,40,24,0.6)", border: "1px solid #04471c" }}
            >
              <p className="font-bold" style={{ color: stat.color, fontSize: 22 }}>
                {stat.value}
              </p>
              <p style={{ color: "#6b9e7a", fontSize: 11 }}>{stat.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Matches feed */}
      <div className="px-5 pt-4">
        <div className="flex items-center gap-2 mb-5">
          <Swords size={18} style={{ color: "#16db65" }} />
          <h2 className="text-white" style={{ fontSize: 18, fontWeight: 700 }}>
            Matches
          </h2>
        </div>

        {/* Favorite tournaments first */}
        {favTournaments.map((t) => (
          <TournamentSection key={t.id} tournament={t} sectionMatches={getMatchesForTournament(t.id)} />
        ))}

        {/* Other joined tournaments */}
        {otherJoinedTournaments.map((t) => (
          <TournamentSection key={t.id} tournament={t} sectionMatches={getMatchesForTournament(t.id)} />
        ))}

        {/* Discover more section */}
        <div
          className="rounded-2xl p-4 mb-6"
          style={{ background: "#0d2818", border: "1px dashed #04471c" }}
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-white font-semibold mb-1">Discover Tournaments</p>
              <p style={{ color: "#6b9e7a", fontSize: 13 }}>Find open tournaments to join</p>
            </div>
            <Link
              to="/tournaments"
              className="px-4 py-2 rounded-xl font-semibold transition-all"
              style={{ background: "linear-gradient(135deg, #058c42, #16db65)", color: "#020202", fontSize: 14 }}
            >
              Explore
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
