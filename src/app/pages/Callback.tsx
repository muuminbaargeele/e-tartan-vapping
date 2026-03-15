import { useEffect, useState, useRef } from "react";
import { useNavigate } from "react-router";
import { Loader2, Swords } from "lucide-react";
import { signinRedirectCallback } from "../../lib/spacetime/auth";
import { useAuth } from "../context/AuthContext";
import { useSpacetime } from "../../lib/spacetime";

export default function Callback() {
  const navigate = useNavigate();
  const { setUserFromOidc } = useAuth();
  const [error, setError] = useState<string | null>(null);
  const [oidcUser, setOidcUser] = useState<any>(null);
  const { connection, isConnected, isSubscribed } = useSpacetime();
  const callbackProcessed = useRef(false);
  const syncCompleted = useRef(false);

  // Phase 1: Process OIDC tokens
  useEffect(() => {
    const handleCallback = async () => {
      if (callbackProcessed.current) return;
      callbackProcessed.current = true;

      try {
        console.log("Processing OIDC callback...");
        const user = await signinRedirectCallback();
        
        if (user && user.profile) {
          console.log("OIDC tokens received. Claims:", user.profile);
          setOidcUser(user);
        } else {
          setError("Failed to get user information from OIDC provider");
        }
      } catch (err: unknown) {
        console.error("OIDC callback error:", err);
        const errorMessage = err instanceof Error ? err.message : "Authentication failed";
        
        if (errorMessage.includes("No matching state")) {
          setError("Authentication timed out. Please try again.");
        } else if (errorMessage.includes("invalid_token") || errorMessage.includes("invalid token")) {
          setError("Token exchange failed. Please configure redirect URI in SpacetimeDB dashboard.");
        } else {
          setError(errorMessage);
        }
      }
    };

    handleCallback();
  }, []);

  // Phase 2: Sync with SpacetimeDB once connected AND subscribed
  useEffect(() => {
    if (syncCompleted.current) return;
    if (!oidcUser || !isConnected || !isSubscribed || !connection || !connection.identity) return;

    const syncUser = async () => {
      syncCompleted.current = true;
      try {
        const identity = connection.identity!.toHexString();
        const email = oidcUser.profile.email || "";
        const name = oidcUser.profile.name || email.split("@")[0];
        
        console.log("Syncing OIDC user with SpacetimeDB. Identity:", identity);
        await setUserFromOidc(identity, email, name);
        navigate("/");
      } catch (err) {
        console.error("SpacetimeDB sync error:", err);
        syncCompleted.current = false; // Allow retry on error
        setError(err instanceof Error ? err.message : "Failed to sync user with database");
      }
    };

    syncUser();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [oidcUser, isConnected, isSubscribed, connection]);

  if (error) {
    return (
      <div
        className="min-h-screen flex flex-col items-center justify-center px-6"
        style={{ background: "linear-gradient(180deg, #020202 0%, #0d2818 100%)" }}
      >
        <div
          className="w-full max-w-sm rounded-2xl p-6 text-center"
          style={{ background: "#0d2818", border: "1px solid #ef4444" }}
        >
          <h2 className="text-white text-xl font-bold mb-2">Authentication Failed</h2>
          <p style={{ color: "#ef4444", marginBottom: 16 }}>{error}</p>
          <button
            onClick={() => navigate("/login")}
            className="px-6 py-2 rounded-xl font-semibold"
            style={{ background: "linear-gradient(135deg, #058c42, #16db65)", color: "#020202" }}
          >
            Back to Login
          </button>
        </div>
      </div>
    );
  }

  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center"
      style={{ background: "linear-gradient(180deg, #020202 0%, #0d2818 100%)" }}
    >
      <div className="flex flex-col items-center">
        <div
          className="w-16 h-16 rounded-2xl flex items-center justify-center mb-4"
          style={{ background: "linear-gradient(135deg, #04471c, #058c42)" }}
        >
          <Swords size={32} color="#16db65" />
        </div>
        <Loader2 size={32} className="animate-spin mb-4" style={{ color: "#16db65" }} />
        <p style={{ color: "#6b9e7a", fontSize: 16 }}>Completing sign in...</p>
      </div>
    </div>
  );
}
