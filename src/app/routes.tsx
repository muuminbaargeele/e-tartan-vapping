import { createBrowserRouter, Navigate, Outlet } from "react-router";
import { useAuth } from "./context/AuthContext";
import AppLayout from "./components/layout/AppLayout";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Verify from "./pages/Verify";
import CompleteProfile from "./pages/CompleteProfile";
import Callback from "./pages/Callback";
import Home from "./pages/Home";
import Tournaments from "./pages/Tournaments";
import TournamentDetail from "./pages/TournamentDetail";
import MyMatches from "./pages/MyMatches";
import MatchDetail from "./pages/MatchDetail";
import More from "./pages/More";
import Profile from "./pages/Profile";
import Settings from "./pages/Settings";

function AuthGuard() {
  const { isAuthenticated, isVerified, isProfileComplete } = useAuth();
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  if (!isVerified) return <Navigate to="/verify" replace />;
  if (!isProfileComplete) return <Navigate to="/complete-profile" replace />;
  return <Outlet />;
}

function GuestGuard() {
  const { isAuthenticated, isVerified, isProfileComplete } = useAuth();
  if (isAuthenticated && isVerified && isProfileComplete) return <Navigate to="/" replace />;
  return <Outlet />;
}

export const router = createBrowserRouter([
  // OIDC callback route (outside auth guards)
  { path: "/callback", Component: Callback },
  // Guest routes (redirect to app if logged in)
  {
    element: <GuestGuard />,
    children: [
      { path: "/login", Component: Login },
      { path: "/signup", Component: Signup },
      { path: "/verify", Component: Verify },
      { path: "/complete-profile", Component: CompleteProfile },
    ],
  },
  // Protected routes
  {
    path: "/",
    element: <AuthGuard />,
    children: [
      {
        Component: AppLayout,
        children: [
          { index: true, Component: Home },
          { path: "tournaments", Component: Tournaments },
          { path: "tournaments/:id", Component: TournamentDetail },
          { path: "my-matches", Component: MyMatches },
          { path: "matches/:id", Component: MatchDetail },
          { path: "more", Component: More },
          { path: "more/profile", Component: Profile },
          { path: "more/settings", Component: Settings },
        ],
      },
    ],
  },
  { path: "*", element: <Navigate to="/" replace /> },
]);
