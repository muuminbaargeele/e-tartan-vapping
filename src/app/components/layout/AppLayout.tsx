import { Outlet, NavLink, useLocation } from "react-router";
import { Trophy, CalendarDays, LayoutGrid, Swords } from "lucide-react";

const navItems = [
  { to: "/", label: "Matches", icon: Swords, exact: true },
  { to: "/tournaments", label: "Tournaments", icon: Trophy, exact: false },
  { to: "/my-matches", label: "My Matches", icon: CalendarDays, exact: false },
  { to: "/more", label: "More", icon: LayoutGrid, exact: false },
];

export default function AppLayout() {
  const location = useLocation();

  const isActive = (to: string, exact: boolean) => {
    if (exact) return location.pathname === to;
    return location.pathname.startsWith(to);
  };

  return (
    <div className="min-h-screen flex flex-col" style={{ background: "#020202" }}>
      {/* Scrollable content */}
      <div className="flex-1 overflow-y-auto pb-20 max-w-2xl mx-auto w-full">
        <Outlet />
      </div>

      {/* Bottom Navigation */}
      <nav
        className="fixed bottom-0 left-0 right-0 z-50 border-t"
        style={{ background: "#0d2818", borderColor: "#04471c" }}
      >
        <div className="max-w-2xl mx-auto flex items-center justify-around px-2 py-2">
          {navItems.map(({ to, label, icon: Icon, exact }) => {
            const active = isActive(to, exact);
            return (
              <NavLink
                key={to}
                to={to}
                className="flex flex-col items-center gap-0.5 px-4 py-1.5 rounded-xl transition-all duration-200 min-w-[60px]"
                style={active ? { background: "rgba(22,219,101,0.12)" } : {}}
              >
                <Icon
                  size={22}
                  style={{ color: active ? "#16db65" : "#4a7a5a" }}
                  strokeWidth={active ? 2.2 : 1.8}
                />
                <span
                  className="text-xs"
                  style={{
                    color: active ? "#16db65" : "#4a7a5a",
                    fontWeight: active ? 600 : 400,
                  }}
                >
                  {label}
                </span>
              </NavLink>
            );
          })}
        </div>
      </nav>
    </div>
  );
}