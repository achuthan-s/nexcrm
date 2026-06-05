import { NavLink, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { LayoutDashboard, Users, Megaphone, BarChart3, Settings, TrendingUp, LogOut } from "lucide-react";
import { useAuth } from "../context/AuthContext";

const navItems = [
  { to: "/", icon: LayoutDashboard, label: "Dashboard" },
  { to: "/customers", icon: Users, label: "Customers" },
  { to: "/campaigns", icon: Megaphone, label: "Campaigns" },
  { to: "/analytics", icon: BarChart3, label: "Analytics" },
];

export default function Sidebar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const displayName = user?.name || "Aryan Shah";
  const role = user?.role || "Administrator";
  const initials = displayName.split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase();

  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

  return (
    <aside
      className="fixed left-0 top-0 h-full z-40 flex flex-col"
      style={{
        width: 260,
        background: "rgba(5,10,18,0.85)",
        backdropFilter: "blur(24px)",
        WebkitBackdropFilter: "blur(24px)",
        borderRight: "1px solid rgba(255,255,255,0.06)",
      }}
    >
      {/* Logo */}
      <div className="px-6 py-7" style={{ borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
        <div className="flex items-center gap-2 mb-1">
          {/* Pulsing dot */}
          <div
            className="pulse-dot w-2 h-2 rounded-full flex-shrink-0"
            style={{ background: "var(--neon-cyan)", color: "var(--neon-cyan)" }}
          />
          <span style={{ fontFamily: '"Bebas Neue", monospace', fontSize: 32, color: "var(--neon-cyan)", letterSpacing: "0.08em", lineHeight: 1 }}>
            NEX
          </span>
          <span style={{ fontFamily: '"Geist Mono", monospace', fontSize: 13, color: "var(--text-muted)", letterSpacing: "0.15em" }}>
            CRM
          </span>
        </div>
        {/* Cyan gradient line */}
        <div
          style={{
            height: 1,
            marginTop: 10,
            background: "linear-gradient(90deg, var(--neon-cyan), transparent)",
            boxShadow: "0 0 8px rgba(0,245,255,0.4)",
          }}
        />
      </div>

      {/* Nav */}
      <nav className="flex-1 px-4 py-5">
        <p
          className="px-3 mb-3"
          style={{ fontFamily: '"Geist Mono", monospace', fontSize: 9, letterSpacing: "0.2em", color: "var(--text-dim)", textTransform: "uppercase" }}
        >
          Navigation
        </p>
        <div className="space-y-1">
          {navItems.map(({ to, icon: Icon, label }) => (
            <NavLink
              key={to}
              to={to}
              end={to === "/"}
              className="block"
            >
              {({ isActive }) => (
                <motion.div
                  whileHover={{ x: 4 }}
                  transition={{ duration: 0.15 }}
                  className="flex items-center gap-3 px-3 py-2.5 rounded-xl relative"
                  style={{
                    background: isActive ? "rgba(0,245,255,0.06)" : "transparent",
                    borderLeft: isActive ? "2px solid var(--neon-cyan)" : "2px solid transparent",
                    boxShadow: isActive ? "-2px 0 8px rgba(0,245,255,0.3)" : "none",
                    transition: "background 0.2s, border-color 0.2s",
                  }}
                >
                  <Icon
                    size={16}
                    style={{ color: isActive ? "var(--neon-cyan)" : "var(--text-muted)", flexShrink: 0 }}
                  />
                  <span
                    style={{
                      fontFamily: '"Geist Mono", monospace',
                      fontSize: 13,
                      color: isActive ? "var(--text-primary)" : "var(--text-muted)",
                      letterSpacing: "0.02em",
                    }}
                  >
                    {label}
                  </span>
                  {isActive && (
                    <div
                      className="ml-auto w-1.5 h-1.5 rounded-full"
                      style={{ background: "var(--neon-cyan)", boxShadow: "0 0 6px var(--neon-cyan)" }}
                    />
                  )}
                </motion.div>
              )}
            </NavLink>
          ))}
        </div>

        {/* System section */}
        <p
          className="px-3 mb-3 mt-6"
          style={{ fontFamily: '"Geist Mono", monospace', fontSize: 9, letterSpacing: "0.2em", color: "var(--text-dim)", textTransform: "uppercase" }}
        >
          System
        </p>
        <NavLink to="/settings" className="block">
          <motion.div
            whileHover={{ x: 4 }}
            transition={{ duration: 0.15 }}
            className="flex items-center gap-3 px-3 py-2.5 rounded-xl"
            style={{ borderLeft: "2px solid transparent" }}
          >
            <Settings size={16} style={{ color: "var(--text-muted)" }} />
            <span style={{ fontFamily: '"Geist Mono", monospace', fontSize: 13, color: "var(--text-muted)" }}>Settings</span>
          </motion.div>
        </NavLink>
      </nav>

      {/* User card */}
      <div className="px-4 pb-6">
        <div
          className="glass p-3 rounded-xl"
          style={{ borderColor: "rgba(255,255,255,0.06)" }}
        >
          <div className="flex items-center gap-3">
            <div style={{ position: "relative", flexShrink: 0 }}>
              <div
                className="w-9 h-9 rounded-full flex items-center justify-center"
                style={{
                  background: "rgba(0,245,255,0.1)",
                  border: "1.5px solid var(--neon-cyan)",
                  boxShadow: "0 0 8px rgba(0,245,255,0.3)",
                  fontFamily: '"Bebas Neue", monospace',
                  fontSize: 15,
                  color: "var(--neon-cyan)",
                  letterSpacing: "0.05em",
                }}
              >
                {initials}
              </div>
              {/* Online dot */}
              <div
                className="pulse-dot absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full border border-void"
                style={{ background: "var(--neon-green)", color: "var(--neon-green)", borderColor: "var(--bg-deep)" }}
              />
            </div>
            <div className="min-w-0">
              <p style={{ fontFamily: '"Geist Mono", monospace', fontSize: 12, color: "var(--text-primary)", fontWeight: 500, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                {displayName}
              </p>
              <p style={{ fontFamily: '"Geist Mono", monospace', fontSize: 10, color: "var(--text-muted)" }}>
                {role}
              </p>
            </div>
            <motion.button
              whileHover={{ scale: 1.12, color: "var(--neon-red)" }}
              whileTap={{ scale: 0.92 }}
              onClick={handleLogout}
              title="Sign out"
              className="ml-auto flex items-center justify-center flex-shrink-0"
              style={{ width: 28, height: 28, borderRadius: 8, background: "transparent", border: "none", color: "var(--text-muted)", cursor: "pointer" }}
            >
              <LogOut size={15} />
            </motion.button>
          </div>
        </div>
      </div>
    </aside>
  );
}
