import { useState, useRef } from "react";
import { useParams, useNavigate, Link } from "react-router";
import {
  ArrowLeft,
  Trophy,
  Clock,
  Upload,
  CheckCircle2,
  Image,
  X,
  Loader2,
  Shield,
  AlertCircle,
  Star,
} from "lucide-react";
import {
  getMatchById,
  getTimeUntilDeadline,
  formatDeadline,
  CURRENT_USER_ID,
  matches,
} from "../data/mockData";

export default function MatchDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const match = getMatchById(id || "");

  const [p1Screenshot, setP1Screenshot] = useState(match?.player1Screenshot ?? false);
  const [p2Screenshot, setP2Screenshot] = useState(match?.player2Screenshot ?? false);
  const [uploading, setUploading] = useState(false);
  const [uploadedFile, setUploadedFile] = useState<string | null>(null);
  const [showSuccess, setShowSuccess] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!match) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen" style={{ background: "#020202" }}>
        <p style={{ color: "#4a7a5a" }}>Match not found</p>
        <button onClick={() => navigate(-1)} style={{ color: "#16db65", marginTop: 16 }}>
          Go back
        </button>
      </div>
    );
  }

  const isPlayer1 = match.player1.id === CURRENT_USER_ID;
  const isPlayer2 = match.player2.id === CURRENT_USER_ID;
  const isParticipant = isPlayer1 || isPlayer2;
  const myScreenshot = isPlayer1 ? p1Screenshot : isPlayer2 ? p2Screenshot : false;
  const isCompleted = match.status === "completed";
  const isScheduled = match.status === "scheduled";
  const isWinner = match.winnerId === CURRENT_USER_ID;
  const isDraw = isCompleted && match.winnerId === undefined;

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    setUploadedFile(url);
  };

  const handleUpload = async () => {
    if (!uploadedFile) return;
    setUploading(true);
    await new Promise((r) => setTimeout(r, 1200));
    if (isPlayer1) setP1Screenshot(true);
    if (isPlayer2) setP2Screenshot(true);
    setShowSuccess(true);
    setUploading(false);
    setTimeout(() => setShowSuccess(false), 3000);
    // Update mock data
    const m = matches.find((m) => m.id === id);
    if (m) {
      if (isPlayer1) m.player1Screenshot = true;
      if (isPlayer2) m.player2Screenshot = true;
    }
  };

  const resultBg =
    isCompleted
      ? isWinner
        ? "linear-gradient(135deg, rgba(22,219,101,0.12), rgba(5,140,66,0.06))"
        : isDraw
        ? "linear-gradient(135deg, rgba(255,170,0,0.12), rgba(255,140,0,0.06))"
        : "linear-gradient(135deg, rgba(239,68,68,0.1), rgba(200,30,30,0.05))"
      : "linear-gradient(180deg, #0d2818 0%, #020202 100%)";

  const scoreColor1 = match.winnerId === match.player1.id ? "#16db65" : isDraw ? "#ffaa00" : "white";
  const scoreColor2 = match.winnerId === match.player2.id ? "#16db65" : isDraw ? "#ffaa00" : "white";

  return (
    <div className="min-h-screen" style={{ background: "#020202" }}>
      {/* Header */}
      <div className="px-5 pt-12 pb-6" style={{ background: resultBg }}>
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 mb-5"
          style={{ color: "#6b9e7a" }}
        >
          <ArrowLeft size={18} />
          <span style={{ fontSize: 14 }}>Back</span>
        </button>

        {/* Tournament info */}
        <div className="flex items-center gap-2 mb-5 justify-center">
          <Trophy size={14} style={{ color: "#058c42" }} />
          <Link to={`/tournaments/${match.tournamentId}`}>
            <span style={{ color: "#6b9e7a", fontSize: 13 }}>{match.tournamentName}</span>
          </Link>
          <span style={{ color: "#04471c" }}>•</span>
          <span style={{ color: "#6b9e7a", fontSize: 13 }}>
            {match.roundName || `Round ${match.round}`}
          </span>
        </div>

        {/* Players + Score */}
        <div className="flex items-center justify-between gap-4">
          {/* Player 1 */}
          <div className="flex flex-col items-center flex-1">
            <div
              className="w-16 h-16 rounded-2xl flex items-center justify-center text-2xl font-black mb-2 shadow-lg"
              style={{
                background:
                  match.player1.id === CURRENT_USER_ID
                    ? "linear-gradient(135deg, #04471c, #058c42)"
                    : "rgba(255,255,255,0.06)",
                color: match.player1.id === CURRENT_USER_ID ? "#16db65" : "#9ec9aa",
                border:
                  match.player1.id === CURRENT_USER_ID
                    ? "2px solid rgba(22,219,101,0.4)"
                    : "1px solid #04471c",
              }}
            >
              {match.player1.username[0]}
            </div>
            <p
              className="font-bold text-center"
              style={{ color: match.player1.id === CURRENT_USER_ID ? "#16db65" : "white", fontSize: 15 }}
            >
              {match.player1.username}
              {match.player1.id === CURRENT_USER_ID && (
                <span style={{ display: "block", color: "#058c42", fontSize: 10, fontWeight: 500 }}>You</span>
              )}
            </p>
            <p style={{ color: "#4a7a5a", fontSize: 11 }}>{match.player1.efootballUsername}</p>
            {isCompleted && match.winnerId === match.player1.id && (
              <div className="flex items-center gap-1 mt-1">
                <Star size={12} fill="#ffaa00" style={{ color: "#ffaa00" }} />
                <span style={{ color: "#ffaa00", fontSize: 11, fontWeight: 600 }}>Winner</span>
              </div>
            )}
          </div>

          {/* Score / VS */}
          <div className="flex flex-col items-center px-2">
            {isCompleted ? (
              <>
                <div className="flex items-center gap-3">
                  <span style={{ color: scoreColor1, fontSize: 40, fontWeight: 900, lineHeight: 1 }}>
                    {match.score1}
                  </span>
                  <span style={{ color: "#04471c", fontSize: 24 }}>-</span>
                  <span style={{ color: scoreColor2, fontSize: 40, fontWeight: 900, lineHeight: 1 }}>
                    {match.score2}
                  </span>
                </div>
                <span
                  className="mt-2 px-3 py-1 rounded-full text-xs font-semibold"
                  style={{
                    background: isParticipant
                      ? isWinner
                        ? "rgba(22,219,101,0.15)"
                        : isDraw
                        ? "rgba(255,170,0,0.15)"
                        : "rgba(239,68,68,0.15)"
                      : "rgba(100,100,100,0.15)",
                    color: isParticipant
                      ? isWinner
                        ? "#16db65"
                        : isDraw
                        ? "#ffaa00"
                        : "#ef4444"
                      : "#6b7280",
                  }}
                >
                  {isParticipant ? (isWinner ? "🏆 You Won!" : isDraw ? "🤝 Draw" : "💔 Lost") : isDraw ? "Draw" : "Final"}
                </span>
              </>
            ) : (
              <div className="flex flex-col items-center gap-2">
                <div
                  className="w-16 h-16 rounded-2xl flex items-center justify-center"
                  style={{ background: "rgba(22,219,101,0.08)", border: "1px solid rgba(22,219,101,0.2)" }}
                >
                  <span style={{ color: "#16db65", fontSize: 18, fontWeight: 900 }}>VS</span>
                </div>
              </div>
            )}
          </div>

          {/* Player 2 */}
          <div className="flex flex-col items-center flex-1">
            <div
              className="w-16 h-16 rounded-2xl flex items-center justify-center text-2xl font-black mb-2 shadow-lg"
              style={{
                background:
                  match.player2.id === CURRENT_USER_ID
                    ? "linear-gradient(135deg, #04471c, #058c42)"
                    : "rgba(255,255,255,0.06)",
                color: match.player2.id === CURRENT_USER_ID ? "#16db65" : "#9ec9aa",
                border:
                  match.player2.id === CURRENT_USER_ID
                    ? "2px solid rgba(22,219,101,0.4)"
                    : "1px solid #04471c",
              }}
            >
              {match.player2.username[0]}
            </div>
            <p
              className="font-bold text-center"
              style={{ color: match.player2.id === CURRENT_USER_ID ? "#16db65" : "white", fontSize: 15 }}
            >
              {match.player2.username}
              {match.player2.id === CURRENT_USER_ID && (
                <span style={{ display: "block", color: "#058c42", fontSize: 10, fontWeight: 500 }}>You</span>
              )}
            </p>
            <p style={{ color: "#4a7a5a", fontSize: 11 }}>{match.player2.efootballUsername}</p>
            {isCompleted && match.winnerId === match.player2.id && (
              <div className="flex items-center gap-1 mt-1">
                <Star size={12} fill="#ffaa00" style={{ color: "#ffaa00" }} />
                <span style={{ color: "#ffaa00", fontSize: 11, fontWeight: 600 }}>Winner</span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Details */}
      <div className="px-5 py-5 space-y-4">
        {/* Match Info */}
        <div
          className="rounded-2xl p-4"
          style={{ background: "#0d2818", border: "1px solid #04471c" }}
        >
          <h3 className="text-white font-semibold mb-3" style={{ fontSize: 15 }}>
            Match Details
          </h3>
          <div className="space-y-2.5">
            {[
              {
                label: "Status",
                value: (
                  <span
                    className="px-2.5 py-0.5 rounded-full text-xs font-semibold capitalize"
                    style={{
                      background:
                        match.status === "completed"
                          ? "rgba(100,100,100,0.2)"
                          : "rgba(22,219,101,0.12)",
                      color: match.status === "completed" ? "#9ca3af" : "#16db65",
                    }}
                  >
                    {match.status}
                  </span>
                ),
              },
              { label: "Round", value: <span style={{ color: "white" }}>{match.roundName || `Round ${match.round}`}</span> },
              {
                label: "Deadline",
                value: match.deadline ? (
                  <div className="flex flex-col items-end">
                    <span style={{ color: "white", fontSize: 13 }}>{formatDeadline(match.deadline)}</span>
                    {isScheduled && (
                      <span style={{ color: "#ffaa00", fontSize: 11 }}>
                        {getTimeUntilDeadline(match.deadline)} remaining
                      </span>
                    )}
                  </div>
                ) : (
                  <span style={{ color: "#4a7a5a" }}>—</span>
                ),
              },
            ].map(({ label, value }) => (
              <div key={label} className="flex items-center justify-between">
                <span style={{ color: "#6b9e7a", fontSize: 14 }}>{label}</span>
                {value}
              </div>
            ))}
          </div>
        </div>

        {/* Deadline warning */}
        {isScheduled && match.deadline && (
          <div
            className="rounded-xl px-4 py-3 flex items-center gap-2"
            style={{ background: "rgba(255,170,0,0.08)", border: "1px solid rgba(255,170,0,0.25)" }}
          >
            <Clock size={16} style={{ color: "#ffaa00", flexShrink: 0 }} />
            <div>
              <p style={{ color: "#ffaa00", fontSize: 13, fontWeight: 600 }}>
                Play before the deadline
              </p>
              <p style={{ color: "#a07030", fontSize: 12 }}>
                Contact your opponent and schedule the match
              </p>
            </div>
          </div>
        )}

        {/* Screenshot Upload Section - only for participants in scheduled matches */}
        {isParticipant && isScheduled && (
          <div
            className="rounded-2xl p-4"
            style={{ background: "#0d2818", border: "1px solid #04471c" }}
          >
            <div className="flex items-center gap-2 mb-3">
              <Upload size={16} style={{ color: "#16db65" }} />
              <h3 className="text-white font-semibold" style={{ fontSize: 15 }}>
                Upload Match Screenshot
              </h3>
            </div>

            {myScreenshot ? (
              <div
                className="rounded-xl p-4 flex flex-col items-center gap-2"
                style={{ background: "rgba(22,219,101,0.08)", border: "1px solid rgba(22,219,101,0.25)" }}
              >
                <CheckCircle2 size={32} style={{ color: "#16db65" }} />
                <p style={{ color: "#16db65", fontWeight: 600 }}>Screenshot Uploaded!</p>
                <p style={{ color: "#6b9e7a", fontSize: 13, textAlign: "center" }}>
                  Waiting for admin to review and decide the result.
                </p>
              </div>
            ) : (
              <>
                {/* Preview */}
                {uploadedFile ? (
                  <div className="relative mb-3">
                    <img
                      src={uploadedFile}
                      alt="Match screenshot"
                      className="w-full rounded-xl object-cover"
                      style={{ maxHeight: 200, border: "1px solid #04471c" }}
                    />
                    <button
                      onClick={() => setUploadedFile(null)}
                      className="absolute top-2 right-2 w-7 h-7 rounded-full flex items-center justify-center"
                      style={{ background: "rgba(0,0,0,0.7)" }}
                    >
                      <X size={14} style={{ color: "white" }} />
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() => fileInputRef.current?.click()}
                    className="w-full rounded-xl flex flex-col items-center gap-3 py-8 mb-3 transition-all hover:opacity-80"
                    style={{
                      background: "rgba(22,219,101,0.04)",
                      border: "2px dashed rgba(22,219,101,0.25)",
                    }}
                  >
                    <Image size={32} style={{ color: "#4a7a5a" }} />
                    <div className="text-center">
                      <p style={{ color: "#9ec9aa", fontSize: 14 }}>Tap to upload screenshot</p>
                      <p style={{ color: "#4a7a5a", fontSize: 12 }}>JPG, PNG supported</p>
                    </div>
                  </button>
                )}

                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={handleFileSelect}
                />

                <button
                  onClick={uploadedFile ? handleUpload : () => fileInputRef.current?.click()}
                  disabled={uploading}
                  className="w-full py-3.5 rounded-xl font-semibold flex items-center justify-center gap-2 transition-all hover:opacity-90 active:scale-95 disabled:opacity-50"
                  style={{
                    background: uploadedFile
                      ? "linear-gradient(135deg, #058c42, #16db65)"
                      : "rgba(5,140,66,0.15)",
                    color: uploadedFile ? "#020202" : "#16db65",
                    border: uploadedFile ? "none" : "1px solid rgba(22,219,101,0.3)",
                    fontSize: 15,
                  }}
                >
                  {uploading ? <Loader2 size={18} className="animate-spin" /> : <Upload size={18} />}
                  {uploading ? "Uploading..." : uploadedFile ? "Submit Screenshot" : "Choose Screenshot"}
                </button>

                {/* Rules */}
                <div className="mt-3 space-y-1.5">
                  {[
                    "Only one screenshot per player",
                    "Must be uploaded before the deadline",
                    "Screenshot must show the final score",
                  ].map((rule) => (
                    <div key={rule} className="flex items-center gap-2">
                      <Shield size={11} style={{ color: "#4a7a5a", flexShrink: 0 }} />
                      <span style={{ color: "#4a7a5a", fontSize: 12 }}>{rule}</span>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
        )}

        {/* Success toast */}
        {showSuccess && (
          <div
            className="fixed bottom-24 left-1/2 -translate-x-1/2 rounded-xl px-5 py-3 flex items-center gap-2 shadow-2xl z-50"
            style={{ background: "#0d2818", border: "1px solid #058c42", minWidth: 240 }}
          >
            <CheckCircle2 size={18} style={{ color: "#16db65" }} />
            <span style={{ color: "#16db65", fontWeight: 600 }}>Screenshot uploaded!</span>
          </div>
        )}

        {/* Screenshot status for both players */}
        <div
          className="rounded-2xl p-4"
          style={{ background: "#0d2818", border: "1px solid #04471c" }}
        >
          <h3 className="text-white font-semibold mb-3" style={{ fontSize: 15 }}>
            Screenshot Status
          </h3>
          {[
            { player: match.player1, uploaded: isPlayer1 ? myScreenshot : p1Screenshot },
            { player: match.player2, uploaded: isPlayer2 ? myScreenshot : p2Screenshot },
          ].map(({ player, uploaded }) => (
            <div
              key={player.id}
              className="flex items-center justify-between py-2.5"
              style={{ borderBottom: "1px solid #04471c" }}
            >
              <div className="flex items-center gap-2">
                <div
                  className="w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold"
                  style={{
                    background: player.id === CURRENT_USER_ID ? "linear-gradient(135deg,#04471c,#058c42)" : "rgba(255,255,255,0.05)",
                    color: player.id === CURRENT_USER_ID ? "#16db65" : "#9ec9aa",
                  }}
                >
                  {player.username[0]}
                </div>
                <span style={{ color: player.id === CURRENT_USER_ID ? "#16db65" : "white", fontSize: 14 }}>
                  {player.username}
                  {player.id === CURRENT_USER_ID && (
                    <span style={{ color: "#4a7a5a", fontSize: 11 }}> (You)</span>
                  )}
                </span>
              </div>
              {uploaded ? (
                <span className="flex items-center gap-1 text-xs" style={{ color: "#16db65" }}>
                  <CheckCircle2 size={13} /> Uploaded
                </span>
              ) : (
                <span className="flex items-center gap-1 text-xs" style={{ color: "#ffaa00" }}>
                  <AlertCircle size={13} /> Pending
                </span>
              )}
            </div>
          ))}
          {(p1Screenshot || isPlayer1 ? myScreenshot : p1Screenshot) &&
            (p2Screenshot || isPlayer2 ? myScreenshot : p2Screenshot) && (
              <p className="mt-3 text-center" style={{ color: "#6b9e7a", fontSize: 13 }}>
                Both screenshots uploaded. Waiting for admin review.
              </p>
            )}
        </div>

        {/* Not a participant notice */}
        {!isParticipant && isScheduled && (
          <div
            className="rounded-xl px-4 py-3 flex items-center gap-2"
            style={{ background: "rgba(100,100,100,0.08)", border: "1px solid #04471c" }}
          >
            <AlertCircle size={16} style={{ color: "#4a7a5a", flexShrink: 0 }} />
            <p style={{ color: "#6b9e7a", fontSize: 13 }}>
              You are not a participant in this match. Only players can upload screenshots.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
