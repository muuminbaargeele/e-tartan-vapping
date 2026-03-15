use spacetimedb::{ReducerContext, Table};

#[spacetimedb::table(accessor = player, public)]
pub struct Player {
    #[primary_key]
    pub identity: spacetimedb::Identity,
    pub username: String,
    pub email: String,
    pub password: String,
    pub efootball_username: String,
    pub efootball_id: String,
    pub wins: i64,
    pub losses: i64,
    pub draws: i64,
    pub tournaments_joined: i64,
    pub country: Option<String>,
    pub auth_provider: String,
}

#[spacetimedb::table(accessor = tournament, public)]
pub struct Tournament {
    #[primary_key]
    pub id: String,
    pub name: String,
    pub tournament_type: String,
    pub max_players: i64,
    pub current_players: i64,
    pub start_date: String,
    pub status: String,
    pub prize: Option<String>,
    pub description: Option<String>,
}

#[spacetimedb::table(accessor = m, public)]
pub struct Match {
    #[primary_key]
    pub id: String,
    pub tournament_id: String,
    pub round: i64,
    pub round_name: Option<String>,
    pub player1_id: String,
    pub player2_id: String,
    pub score1: Option<i64>,
    pub score2: Option<i64>,
    pub status: String,
    pub winner_id: Option<String>,
    pub player1_screenshot: bool,
    pub player2_screenshot: bool,
    pub deadline: Option<String>,
}

#[spacetimedb::reducer]
pub fn create_player(
    ctx: &ReducerContext,
    username: String,
    email: String,
    password: String,
    efootball_username: String,
) {
    let identity = ctx.sender();
    
    // Check if player already exists — avoid duplicate key error
    if ctx.db.player().identity().find(identity).is_some() {
        // Player already exists — skip creation
        return;
    }
    
    let player = Player {
        identity,
        username,
        email,
        password,
        efootball_username,
        efootball_id: String::new(),
        wins: 0,
        losses: 0,
        draws: 0,
        tournaments_joined: 0,
        country: None,
        auth_provider: "email".to_string(),
    };
    
    ctx.db.player().insert(player);
}

#[spacetimedb::reducer]
pub fn create_player_oidc(
    ctx: &ReducerContext,
    username: String,
    email: String,
) {
    let identity = ctx.sender();
    
    // Check if player already exists — avoid duplicate key error
    if ctx.db.player().identity().find(identity).is_some() {
        // Player already exists — skip creation
        return;
    }
    
    let player = Player {
        identity,
        username,
        email,
        password: String::new(),
        efootball_username: String::new(),
        efootball_id: String::new(),
        wins: 0,
        losses: 0,
        draws: 0,
        tournaments_joined: 0,
        country: None,
        auth_provider: "google".to_string(),
    };
    
    ctx.db.player().insert(player);
}

#[spacetimedb::reducer]
pub fn update_player_profile(
    ctx: &ReducerContext,
    efootball_id: String,
    efootball_username: String,
) -> Result<(), String> {
    let identity = ctx.sender();
    
    let player = ctx.db.player().identity().find(identity)
        .ok_or("Player not found")?;
    
    let username = player.username.clone();
    let email = player.email.clone();
    let password = player.password.clone();
    let wins = player.wins;
    let losses = player.losses;
    let draws = player.draws;
    let tournaments_joined = player.tournaments_joined;
    let country = player.country.clone();
    let auth_provider = player.auth_provider.clone();
    
    ctx.db.player().delete(player);
    
    let updated_player = Player {
        identity,
        username,
        email,
        password,
        efootball_id,
        efootball_username,
        wins,
        losses,
        draws,
        tournaments_joined,
        country,
        auth_provider,
    };
    
    ctx.db.player().insert(updated_player);
    
    Ok(())
}

#[spacetimedb::reducer]
pub fn create_tournament(
    ctx: &ReducerContext,
    id: String,
    name: String,
    tournament_type: String,
    max_players: i64,
    start_date: String,
    prize: Option<String>,
    description: Option<String>,
) {
    let tournament = Tournament {
        id,
        name,
        tournament_type,
        max_players,
        current_players: 0,
        start_date,
        status: "open".to_string(),
        prize,
        description,
    };
    
    ctx.db.tournament().insert(tournament);
}

#[spacetimedb::reducer]
pub fn create_match(
    ctx: &ReducerContext,
    id: String,
    tournament_id: String,
    round: i64,
    round_name: Option<String>,
    player1_id: String,
    player2_id: String,
    deadline: Option<String>,
) {
    let m = Match {
        id,
        tournament_id,
        round,
        round_name,
        player1_id,
        player2_id,
        score1: None,
        score2: None,
        status: "scheduled".to_string(),
        winner_id: None,
        player1_screenshot: false,
        player2_screenshot: false,
        deadline,
    };
    
    ctx.db.m().insert(m);
}
