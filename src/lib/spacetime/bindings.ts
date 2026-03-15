export interface Player {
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

export interface Tournament {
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

export interface Match {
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

export interface LeagueTable {
  id: string;
  tournamentId: string;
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
  tournamentId: string;
  round: number;
  player1: string;
  player2: string;
  status: string;
  score1?: number;
  score2?: number;
  winner?: string;
}

export interface Tables {
  player: {
    iter: () => Player[];
    filter: (predicate: (p: Player) => boolean) => Player[];
    filterByIdentity: (identity: string) => Player | undefined;
    insert: (player: Player) => void;
    update: (player: Player) => void;
    delete: (player: Player) => void;
    onInsert: (callback: (ctx: unknown, player: Player) => void) => void;
    onUpdate: (callback: (ctx: unknown, oldPlayer: Player, newPlayer: Player) => void) => void;
    onDelete: (callback: (ctx: unknown, player: Player) => void) => void;
  };
  tournament: {
    iter: () => Tournament[];
    filter: (predicate: (t: Tournament) => boolean) => Tournament[];
    filterById: (id: string) => Tournament | undefined;
    insert: (tournament: Tournament) => void;
    update: (tournament: Tournament) => void;
    delete: (tournament: Tournament) => void;
    onInsert: (callback: (ctx: unknown, tournament: Tournament) => void) => void;
    onUpdate: (callback: (ctx: unknown, oldTournament: Tournament, newTournament: Tournament) => void) => void;
    onDelete: (callback: (ctx: unknown, tournament: Tournament) => void) => void;
  };
  match: {
    iter: () => Match[];
    filter: (predicate: (m: Match) => boolean) => Match[];
    filterById: (id: string) => Match | undefined;
    filterByTournamentId: (tournamentId: string) => Match[];
    insert: (match: Match) => void;
    update: (match: Match) => void;
    delete: (match: Match) => void;
    onInsert: (callback: (ctx: unknown, match: Match) => void) => void;
    onUpdate: (callback: (ctx: unknown, oldMatch: Match, newMatch: Match) => void) => void;
    onDelete: (callback: (ctx: unknown, match: Match) => void) => void;
  };
  leagueTable: {
    iter: () => LeagueTable[];
    filter: (predicate: (l: LeagueTable) => boolean) => LeagueTable[];
    filterByTournamentId: (tournamentId: string) => LeagueTable[];
    insert: (entry: LeagueTable) => void;
    update: (entry: LeagueTable) => void;
    delete: (entry: LeagueTable) => void;
  };
  bracketMatch: {
    iter: () => BracketMatch[];
    filter: (predicate: (b: BracketMatch) => boolean) => BracketMatch[];
    filterById: (id: string) => BracketMatch | undefined;
    filterByTournamentId: (tournamentId: string) => BracketMatch[];
    insert: (match: BracketMatch) => void;
    update: (match: BracketMatch) => void;
    delete: (match: BracketMatch) => void;
  };
}

export interface Reducers {
  createPlayer: (username: string, email: string, efootballUsername: string, efootballId: string) => void;
  updatePlayerStats: (identity: string, wins: number, losses: number, draws: number) => void;
  createTournament: (id: string, name: string, tournamentType: string, maxPlayers: number, startDate: string, prize?: string, description?: string) => void;
  joinTournament: (tournamentId: string) => void;
  createMatch: (id: string, tournamentId: string, round: number, roundName: string | undefined, player1Id: string, player2Id: string, deadline: string | undefined) => void;
  submitMatchResult: (matchId: string, score1: number, score2: number, player1Screenshot: boolean, player2Screenshot: boolean) => void;
  updateLeagueTable: (tournamentId: string, playerId: string, result: string, gf: number, ga: number) => void;
  updateBracketMatch: (matchId: string, score1: number | undefined, score2: number | undefined, winner: string | undefined, status: string) => void;
}

export interface DbConnection {
  db: Tables;
  reducers: Reducers;
  disconnect: () => void;
  subscriptionBuilder: () => {
    subscribe: (queries: string[]) => void;
    onApplied: (callback: () => void) => void;
  };
}
