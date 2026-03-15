import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
import { useSpacetime } from "../../lib/spacetime";
import { signinRedirect, signout as oidcSignout } from "../../lib/spacetime/auth";

interface AuthUser {
  id: string;
  identity: string;
  username: string;
  email: string;
  efootballUsername: string;
  efootballId: string;
  verified: boolean;
  profileComplete: boolean;
}

interface AuthContextType {
  user: AuthUser | null;
  isAuthenticated: boolean;
  isVerified: boolean;
  isProfileComplete: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  signup: (username: string, email: string, password: string, efootballUsername: string) => Promise<void>;
  loginWithSpacetimeAuth: () => Promise<void>;
  loginAnonymously: () => Promise<void>;
  setUserFromOidc: (identity: string, email: string, username: string) => Promise<void>;
  verify: (otp: string) => Promise<void>;
  completeProfile: (efootballId: string, efootballUsername: string) => Promise<void>;
  logout: () => Promise<void>;
  updateProfile: (data: Partial<AuthUser>) => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

function loadUser(): AuthUser | null {
  try {
    const saved = localStorage.getItem("etartan_user");
    return saved ? JSON.parse(saved) : null;
  } catch {
    return null;
  }
}

function saveUser(u: AuthUser | null) {
  if (u) localStorage.setItem("etartan_user", JSON.stringify(u));
  else localStorage.removeItem("etartan_user");
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(loadUser);
  const [isLoading, setIsLoading] = useState(true);
  const { connection, isConnected, isSubscribed } = useSpacetime();

  const loadUserFromSpacetime = useCallback(async (identity: string) => {
    if (!connection || !connection.db.player) return null;

    try {
      const playerTable = connection.db.player;
      if (playerTable && typeof playerTable.iter === 'function') {
        for (const player of playerTable.iter()) {
          if (player.identity.toHexString() === identity) {
            return {
              id: player.identity.toHexString(),
              identity: player.identity.toHexString(),
              username: player.username,
              email: player.email,
              efootballUsername: player.efootballUsername,
              efootballId: player.efootballId,
              verified: true,
              profileComplete: !!player.efootballId,
            } as AuthUser;
          }
        }
      }
    } catch (err) {
      console.error("Failed to load user from SpacetimeDB:", err);
    }
    return null;
  }, [connection]);

  useEffect(() => {
    const initAuth = async () => {
      if (isConnected && connection) {
        const identity = localStorage.getItem("spacetime_identity");
        if (identity) {
          const loadedUser = await loadUserFromSpacetime(identity);
          if (loadedUser) {
            setUser(loadedUser);
          }
        }
      }
      setIsLoading(false);
    };

    initAuth();
  }, [isConnected, connection, loadUserFromSpacetime]);

  const persistUser = (u: AuthUser | null) => {
    setUser(u);
    saveUser(u);
    if (u) {
      localStorage.setItem("spacetime_identity", u.identity);
    } else {
      localStorage.removeItem("spacetime_identity");
    }
  };

  const login = async (email: string, password: string) => {
    if (!connection || !isConnected) {
      throw new Error("Not connected to database");
    }

    try {
      const playerTable = connection.db.player;
      if (!playerTable || typeof playerTable.iter !== 'function') {
        throw new Error("Player table not available");
      }

      let player = null;
      for (const p of playerTable.iter()) {
        if (p.email === email && p.password === password) {
          player = p;
          break;
        }
      }

      if (!player) {
        throw new Error("Invalid credentials");
      }

      const authUser: AuthUser = {
        id: player.identity.toHexString(),
        identity: player.identity.toHexString(),
        username: player.username,
        email: player.email,
        efootballUsername: player.efootballUsername,
        efootballId: player.efootballId,
        verified: true,
        profileComplete: !!player.efootballId,
      };

      persistUser(authUser);
    } catch (error) {
      console.error("Login error:", error);
      throw error;
    }
  };

  const signup = async (username: string, email: string, password: string, efootballUsername: string) => {
    if (!connection || !isConnected) {
      throw new Error("Not connected to database");
    }

    try {
      const reducers = connection.reducers;
      if (!reducers || typeof reducers.createPlayer !== 'function') {
        throw new Error("createPlayer reducer not available");
      }

      reducers.createPlayer({ username, email, password, efootballUsername });

      const playerTable = connection.db.player;
      if (playerTable && typeof playerTable.iter === 'function') {
        for (const player of playerTable.iter()) {
          if (player.email === email) {
            const authUser: AuthUser = {
              id: player.identity.toHexString(),
              identity: player.identity.toHexString(),
              username: player.username,
              email: player.email,
              efootballUsername: player.efootballUsername,
              efootballId: player.efootballId,
              verified: true,
              profileComplete: false,
            };

            persistUser(authUser);
            break;
          }
        }
      }
    } catch (error) {
      console.error("Signup error:", error);
      throw error;
    }
  };

  const loginWithSpacetimeAuth = async () => {
    await signinRedirect();
  };
  
  const loginAnonymously = async () => {
    if (!connection || !isConnected || !connection.identity) {
      throw new Error("Not connected to database");
    }

    // Wait for subscriptions to load table data
    if (!isSubscribed) {
      console.log("Waiting for subscription data before guest login...");
      for (let i = 0; i < 10; i++) {
        await new Promise(resolve => setTimeout(resolve, 500));
        // Check if we have subscription data by trying to iterate the player table
        if (connection.db.player && typeof connection.db.player.iter === 'function') {
          // If we can iterate without error, subscriptions are likely ready
          break;
        }
      }
    }
    
    const identity = connection.identity.toHexString();
    
    // Check if player exists, if not create a guest player
    let player = await loadUserFromSpacetime(identity);
    
    if (!player) {
      const reducers = connection.reducers;
      if (reducers && typeof reducers.createPlayerOidc === 'function') {
        reducers.createPlayerOidc({ username: `Guest_${identity.slice(0, 8)}`, email: `guest_${identity.slice(0, 8)}@etartan.local` });
        
        // Wait for player to be created
        for (let i = 0; i < 10; i++) {
          await new Promise(resolve => setTimeout(resolve, 500));
          player = await loadUserFromSpacetime(identity);
          if (player) break;
        }
      }
    }
    
    if (player) {
      persistUser(player);
    } else {
      throw new Error("Failed to create anonymous guest account");
    }
  };

  const setUserFromOidc = async (identity: string, email: string, username: string) => {
    if (!connection || !isConnected) {
      throw new Error("Not connected to database");
    }

    try {
      let playerTable = connection.db.player;
      
      if (!playerTable || typeof playerTable.iter !== 'function') {
        throw new Error("Player table not available");
      }

      const findExistingPlayer = () => {
        if (!playerTable) return null;
        for (const p of playerTable.iter()) {
          if (p.identity.toHexString() === identity) {
            return p;
          }
        }
        return null;
      };

      let existingPlayer = findExistingPlayer();

      if (!existingPlayer) {
        console.log("Player not found, creating new OIDC player...");
        const reducers = connection.reducers;
        if (!reducers || typeof reducers.createPlayerOidc !== 'function') {
          throw new Error("createPlayerOidc reducer not available");
        }

        reducers.createPlayerOidc({ username, email });

        // Retry finding the player for a few seconds since reducers are async
        for (let i = 0; i < 10; i++) {
          await new Promise(resolve => setTimeout(resolve, 500));
          existingPlayer = findExistingPlayer();
          if (existingPlayer) {
            console.log("Player found after creation!");
            break;
          }
        }
      }

      if (existingPlayer) {
        const authUser: AuthUser = {
          id: existingPlayer.identity.toHexString(),
          identity: existingPlayer.identity.toHexString(),
          username: existingPlayer.username,
          email: existingPlayer.email,
          efootballUsername: existingPlayer.efootballUsername,
          efootballId: existingPlayer.efootballId,
          verified: true,
          profileComplete: !!existingPlayer.efootballId,
        };

        persistUser(authUser);
      } else {
        throw new Error("Failed to create or find user after timeout");
      }
    } catch (error) {
      console.error("OIDC set user error:", error);
      throw error;
    }
  };

  const verify = async (_otp: string) => {
    await new Promise((r) => setTimeout(r, 600));
    if (!user) return;
    const updated = { ...user, verified: true };
    persistUser(updated);
  };

  const completeProfile = async (efootballId: string, efootballUsername: string) => {
    if (!connection || !isConnected) {
      throw new Error("Not connected to database");
    }

    try {
      const reducers = connection.reducers;
      if (!reducers || typeof reducers.updatePlayerProfile !== 'function') {
        throw new Error("updatePlayerProfile reducer not available");
      }

      reducers.updatePlayerProfile({ efootballId: efootballId, efootballUsername: efootballUsername });

      for (let i = 0; i < 10; i++) {
        await new Promise(resolve => setTimeout(resolve, 500));
        const updated = await loadUserFromSpacetime(user!.identity);
        if (updated && updated.profileComplete) {
          persistUser(updated);
          return;
        }
      }

      const updated = { ...user!, efootballId, efootballUsername, profileComplete: true };
      persistUser(updated);
    } catch (error) {
      console.error("Complete profile error:", error);
      throw error;
    }
  };

  const updateProfile = (data: Partial<AuthUser>) => {
    if (!user) return;
    const updated = { ...user, ...data };
    persistUser(updated);
  };

  const logout = async () => {
    // Clear local user state first
    persistUser(null);
    
    // Clear SpacetimeDB token
    localStorage.removeItem("spacetime_token");
    localStorage.removeItem("spacetime_identity");
    
    // Clear session storage (OIDC state)
    sessionStorage.clear();
    
    // Attempt OIDC signout redirect (will no-op for guest users)
    try {
      await oidcSignout();
    } catch {
      // Ignore OIDC signout errors — guest users won't have an OIDC session
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        isVerified: user?.verified ?? false,
        isProfileComplete: user?.profileComplete ?? false,
        isLoading,
        login,
        signup,
        loginWithSpacetimeAuth,
        loginAnonymously,
        setUserFromOidc,
        verify,
        completeProfile,
        logout,
        updateProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
