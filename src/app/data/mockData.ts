export interface Player {
  id: string;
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

export interface Tournament {
  id: string;
  name: string;
  type: "knockout" | "league";
  maxPlayers: number;
  currentPlayers: number;
  startDate: string;
  status: "open" | "ongoing" | "completed";
  prize?: string;
  description?: string;
  isFavorite?: boolean;
  joinedByUser?: boolean;
}

export interface Match {
  id: string;
  tournamentId: string;
  tournamentName: string;
  round: number;
  roundName?: string;
  player1: { id: string; username: string; efootballUsername: string };
  player2: { id: string; username: string; efootballUsername: string };
  status: "scheduled" | "ongoing" | "completed";
  deadline?: string;
  score1?: number;
  score2?: number;
  winnerId?: string;
  player1Screenshot?: boolean;
  player2Screenshot?: boolean;
}

export interface LeagueRow {
  playerId: string;
  playerName: string;
  played: number;
  won: number;
  drawn: number;
  lost: number;
  gf: number;
  ga: number;
  pts: number;
}

export interface BracketMatch {
  id: string;
  player1: string;
  player2: string;
  status: "scheduled" | "completed" | "pending";
  score1?: number;
  score2?: number;
  winner?: string;
}

export interface BracketRound {
  name: string;
  matches: BracketMatch[];
}

export const CURRENT_USER_ID = "p1";

export const currentUser: Player = {
  id: "p1",
  username: "AliHassan",
  email: "ali@email.com",
  efootballUsername: "AliPro2024",
  efootballId: "EF-123456",
  wins: 8,
  losses: 3,
  draws: 1,
  tournamentsJoined: 4,
  country: "SA",
};

export const players: Player[] = [
  currentUser,
  {
    id: "p2",
    username: "AhmedKing",
    email: "ahmed@email.com",
    efootballUsername: "AhmedKing99",
    efootballId: "EF-234567",
    wins: 12,
    losses: 5,
    draws: 2,
    tournamentsJoined: 6,
    country: "EG",
  },
  {
    id: "p3",
    username: "OmarGoal",
    email: "omar@email.com",
    efootballUsername: "OmarGoalz",
    efootballId: "EF-345678",
    wins: 6,
    losses: 8,
    draws: 0,
    tournamentsJoined: 3,
    country: "MA",
  },
  {
    id: "p4",
    username: "KhaledFC",
    email: "khaled@email.com",
    efootballUsername: "KhaledFC22",
    efootballId: "EF-456789",
    wins: 15,
    losses: 2,
    draws: 1,
    tournamentsJoined: 7,
    country: "SA",
  },
  {
    id: "p5",
    username: "YoussefB",
    email: "youssef@email.com",
    efootballUsername: "YoussefBoss",
    efootballId: "EF-567890",
    wins: 9,
    losses: 6,
    draws: 3,
    tournamentsJoined: 5,
    country: "TN",
  },
  {
    id: "p6",
    username: "MohamedX",
    email: "mohamed@email.com",
    efootballUsername: "MohamedX7",
    efootballId: "EF-678901",
    wins: 11,
    losses: 4,
    draws: 1,
    tournamentsJoined: 5,
    country: "EG",
  },
  {
    id: "p7",
    username: "TarekPro",
    email: "tarek@email.com",
    efootballUsername: "TarekPro1",
    efootballId: "EF-789012",
    wins: 7,
    losses: 7,
    draws: 2,
    tournamentsJoined: 4,
    country: "LY",
  },
  {
    id: "p8",
    username: "SalemElite",
    email: "salem@email.com",
    efootballUsername: "SalemElite",
    efootballId: "EF-890123",
    wins: 13,
    losses: 3,
    draws: 2,
    tournamentsJoined: 6,
    country: "SA",
  },
];

export let tournaments: Tournament[] = [
  {
    id: "t1",
    name: "Ramadan Cup 2026",
    type: "knockout",
    maxPlayers: 16,
    currentPlayers: 12,
    startDate: "2026-03-20",
    status: "open",
    prize: "500 SAR",
    description:
      "Special Ramadan tournament for top eFootball players. Knockout format, 16 players, single elimination. Show your skills this holy month!",
    isFavorite: true,
    joinedByUser: true,
  },
  {
    id: "t2",
    name: "Champions League S3",
    type: "league",
    maxPlayers: 32,
    currentPlayers: 32,
    startDate: "2026-03-10",
    status: "ongoing",
    prize: "1,000 SAR",
    description:
      "Season 3 of the prestigious Champions League. Full league format with home and away matches. The best of the best compete here.",
    isFavorite: true,
    joinedByUser: true,
  },
  {
    id: "t3",
    name: "Weekend Warriors Cup",
    type: "knockout",
    maxPlayers: 8,
    currentPlayers: 5,
    startDate: "2026-03-25",
    status: "open",
    prize: "200 SAR",
    description: "A quick weekend knockout tournament for all skill levels. Fun and competitive!",
    joinedByUser: false,
  },
  {
    id: "t4",
    name: "Pro League Cup",
    type: "league",
    maxPlayers: 16,
    currentPlayers: 16,
    startDate: "2026-02-01",
    status: "completed",
    prize: "800 SAR",
    description: "The completed winter league. Champion: KhaledFC",
    joinedByUser: false,
  },
  {
    id: "t5",
    name: "Gulf Championship",
    type: "knockout",
    maxPlayers: 32,
    currentPlayers: 28,
    startDate: "2026-03-22",
    status: "open",
    prize: "2,000 SAR",
    description:
      "The biggest tournament of the season. Open to all Gulf region players. Massive prize pool!",
    joinedByUser: false,
  },
  {
    id: "t6",
    name: "Spring Invitational",
    type: "league",
    maxPlayers: 12,
    currentPlayers: 12,
    startDate: "2026-03-12",
    status: "ongoing",
    prize: "600 SAR",
    description: "Exclusive invitational for top-ranked players of the season.",
    joinedByUser: false,
  },
];

export let matches: Match[] = [
  // My matches — Champions League S3
  {
    id: "m1",
    tournamentId: "t2",
    tournamentName: "Champions League S3",
    round: 3,
    roundName: "Matchday 3",
    player1: { id: "p1", username: "AliHassan", efootballUsername: "AliPro2024" },
    player2: { id: "p4", username: "KhaledFC", efootballUsername: "KhaledFC22" },
    status: "scheduled",
    deadline: "2026-03-17T23:59:00",
    player1Screenshot: false,
    player2Screenshot: false,
  },
  {
    id: "m2",
    tournamentId: "t2",
    tournamentName: "Champions League S3",
    round: 2,
    roundName: "Matchday 2",
    player1: { id: "p1", username: "AliHassan", efootballUsername: "AliPro2024" },
    player2: { id: "p3", username: "OmarGoal", efootballUsername: "OmarGoalz" },
    status: "completed",
    score1: 3,
    score2: 1,
    winnerId: "p1",
    player1Screenshot: true,
    player2Screenshot: true,
  },
  {
    id: "m3",
    tournamentId: "t2",
    tournamentName: "Champions League S3",
    round: 1,
    roundName: "Matchday 1",
    player1: { id: "p1", username: "AliHassan", efootballUsername: "AliPro2024" },
    player2: { id: "p2", username: "AhmedKing", efootballUsername: "AhmedKing99" },
    status: "completed",
    score1: 2,
    score2: 2,
    player1Screenshot: true,
    player2Screenshot: true,
  },
  // My matches — Ramadan Cup
  {
    id: "m4",
    tournamentId: "t1",
    tournamentName: "Ramadan Cup 2026",
    round: 1,
    roundName: "Quarter Final",
    player1: { id: "p1", username: "AliHassan", efootballUsername: "AliPro2024" },
    player2: { id: "p5", username: "YoussefB", efootballUsername: "YoussefBoss" },
    status: "scheduled",
    deadline: "2026-03-21T23:59:00",
    player1Screenshot: false,
    player2Screenshot: false,
  },
  // Other matches in Champions League S3
  {
    id: "m5",
    tournamentId: "t2",
    tournamentName: "Champions League S3",
    round: 3,
    roundName: "Matchday 3",
    player1: { id: "p2", username: "AhmedKing", efootballUsername: "AhmedKing99" },
    player2: { id: "p6", username: "MohamedX", efootballUsername: "MohamedX7" },
    status: "scheduled",
    deadline: "2026-03-17T23:59:00",
    player1Screenshot: false,
    player2Screenshot: true,
  },
  {
    id: "m6",
    tournamentId: "t2",
    tournamentName: "Champions League S3",
    round: 3,
    roundName: "Matchday 3",
    player1: { id: "p7", username: "TarekPro", efootballUsername: "TarekPro1" },
    player2: { id: "p8", username: "SalemElite", efootballUsername: "SalemElite" },
    status: "completed",
    score1: 1,
    score2: 2,
    winnerId: "p8",
    player1Screenshot: true,
    player2Screenshot: true,
  },
  {
    id: "m7",
    tournamentId: "t2",
    tournamentName: "Champions League S3",
    round: 2,
    roundName: "Matchday 2",
    player1: { id: "p4", username: "KhaledFC", efootballUsername: "KhaledFC22" },
    player2: { id: "p5", username: "YoussefB", efootballUsername: "YoussefBoss" },
    status: "completed",
    score1: 4,
    score2: 0,
    winnerId: "p4",
    player1Screenshot: true,
    player2Screenshot: true,
  },
  // Ramadan Cup - other matches
  {
    id: "m8",
    tournamentId: "t1",
    tournamentName: "Ramadan Cup 2026",
    round: 1,
    roundName: "Quarter Final",
    player1: { id: "p4", username: "KhaledFC", efootballUsername: "KhaledFC22" },
    player2: { id: "p7", username: "TarekPro", efootballUsername: "TarekPro1" },
    status: "scheduled",
    deadline: "2026-03-21T23:59:00",
    player1Screenshot: false,
    player2Screenshot: false,
  },
  {
    id: "m9",
    tournamentId: "t1",
    tournamentName: "Ramadan Cup 2026",
    round: 1,
    roundName: "Quarter Final",
    player1: { id: "p2", username: "AhmedKing", efootballUsername: "AhmedKing99" },
    player2: { id: "p8", username: "SalemElite", efootballUsername: "SalemElite" },
    status: "scheduled",
    deadline: "2026-03-21T23:59:00",
    player1Screenshot: false,
    player2Screenshot: false,
  },
  {
    id: "m10",
    tournamentId: "t1",
    tournamentName: "Ramadan Cup 2026",
    round: 1,
    roundName: "Quarter Final",
    player1: { id: "p3", username: "OmarGoal", efootballUsername: "OmarGoalz" },
    player2: { id: "p6", username: "MohamedX", efootballUsername: "MohamedX7" },
    status: "scheduled",
    deadline: "2026-03-21T23:59:00",
    player1Screenshot: false,
    player2Screenshot: false,
  },
];

export const leagueTable: LeagueRow[] = [
  { playerId: "p4", playerName: "KhaledFC", played: 3, won: 3, drawn: 0, lost: 0, gf: 10, ga: 2, pts: 9 },
  { playerId: "p8", playerName: "SalemElite", played: 3, won: 2, drawn: 0, lost: 1, gf: 7, ga: 4, pts: 6 },
  { playerId: "p1", playerName: "AliHassan", played: 2, won: 1, drawn: 1, lost: 0, gf: 5, ga: 3, pts: 4 },
  { playerId: "p2", playerName: "AhmedKing", played: 2, won: 0, drawn: 1, lost: 1, gf: 3, ga: 5, pts: 1 },
  { playerId: "p6", playerName: "MohamedX", played: 1, won: 0, drawn: 0, lost: 1, gf: 0, ga: 4, pts: 0 },
  { playerId: "p5", playerName: "YoussefB", played: 1, won: 0, drawn: 0, lost: 1, gf: 0, ga: 4, pts: 0 },
  { playerId: "p3", playerName: "OmarGoal", played: 1, won: 0, drawn: 0, lost: 1, gf: 1, ga: 3, pts: 0 },
  { playerId: "p7", playerName: "TarekPro", played: 1, won: 0, drawn: 0, lost: 1, gf: 1, ga: 2, pts: 0 },
];

export const ramadanKnockoutBracket: BracketRound[] = [
  {
    name: "Quarter Finals",
    matches: [
      { id: "kb1", player1: "AliHassan", player2: "YoussefB", status: "scheduled" },
      { id: "kb2", player1: "KhaledFC", player2: "TarekPro", status: "scheduled" },
      { id: "kb3", player1: "AhmedKing", player2: "SalemElite", status: "scheduled" },
      { id: "kb4", player1: "OmarGoal", player2: "MohamedX", status: "scheduled" },
    ],
  },
  {
    name: "Semi Finals",
    matches: [
      { id: "kb5", player1: "TBD", player2: "TBD", status: "pending" },
      { id: "kb6", player1: "TBD", player2: "TBD", status: "pending" },
    ],
  },
  {
    name: "Final",
    matches: [{ id: "kb7", player1: "TBD", player2: "TBD", status: "pending" }],
  },
];

export function getTournamentById(id: string) {
  return tournaments.find((t) => t.id === id);
}

export function getMatchById(id: string) {
  return matches.find((m) => m.id === id);
}

export function getMatchesByTournament(tournamentId: string) {
  return matches.filter((m) => m.tournamentId === tournamentId);
}

export function getUserMatches() {
  return matches.filter(
    (m) => m.player1.id === CURRENT_USER_ID || m.player2.id === CURRENT_USER_ID
  );
}

export function isUserInMatch(match: Match) {
  return match.player1.id === CURRENT_USER_ID || match.player2.id === CURRENT_USER_ID;
}

export function formatDeadline(deadline: string): string {
  const d = new Date(deadline);
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" });
}

export function getTimeUntilDeadline(deadline: string): string {
  const now = new Date();
  const d = new Date(deadline);
  const diff = d.getTime() - now.getTime();
  if (diff <= 0) return "Expired";
  const hours = Math.floor(diff / (1000 * 60 * 60));
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  if (hours > 24) {
    const days = Math.floor(hours / 24);
    return `${days}d ${hours % 24}h`;
  }
  return `${hours}h ${minutes}m`;
}
