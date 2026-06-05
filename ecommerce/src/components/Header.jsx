import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Bell, Moon } from "lucide-react";
import { useLocation } from "react-router-dom";
import NotificationPanel from "./NotificationPanel";
import { glassNotifications } from "../data/mockData";

const PAGE_NAMES = {
  "/": "Dashboard",
  "/customers": "Customers",
  "/campaigns": "Campaigns",
  "/analytics": "Analytics",
  "/settings": "Settings",
};

export default function Header() {
  const [notifOpen, setNotifOpen] = useState(false);
  const [notifs, setNotifs] = useState(glassNotifications);
  const location = useLocation();
  const pageName = PAGE_NAMES[location.pathname] || "NexCRM";

  const unreadCount = notifs.filter((n) => !n.read).length;
  const markAllRead = () => setNotifs((p) => p.map((n) => ({ ...n, read: true })));

  return (
    <>
      <header
        className="fixed top-0 right-0 z-30 flex items-center px-8 h-16 gap-6"
        style={{
          left: 260,
          background: "rgba(2,4,8,0.7)",
          backdropFilter: "blur(24px)",
          WebkitBackdropFilter: "blur(24px)",
          borderBottom: "1px solid rgba(255,255,255,0.06)",
        }}
      >
        {/* Breadcrumb */}
        <div className="flex items-center gap-2" style={{ flexShrink: 0 }}>
          <span style={{ fontFamily: '"Geist Mono", monospace', fontSize: 12, color: "var(--text-dim)" }}>
            NexCRM
          </span>
          <span style={{ color: "var(--text-dim)", fontSize: 12 }}>/</span>
          <span style={{ fontFamily: '"Geist Mono", monospace', fontSize: 12, color: "var(--text-primary)" }}>
            {pageName}
          </span>
        </div>

        {/* Search */}
        <motion.div
          className="flex items-center gap-2.5 px-4 py-2 flex-1 max-w-sm"
          style={{
            background: "rgba(255,255,255,0.04)",
            border: "1px solid rgba(255,255,255,0.08)",
            borderRadius: 999,
            backdropFilter: "blur(12px)",
          }}
          whileFocus={{ borderColor: "var(--neon-cyan)", boxShadow: "0 0 0 1px var(--neon-cyan)" }}
        >
          <Search size={13} style={{ color: "var(--neon-cyan)", flexShrink: 0 }} />
          <input
            type="text"
            placeholder="Search anything..."
            className="bg-transparent outline-none flex-1"
            style={{
              fontFamily: '"Geist Mono", monospace',
              fontSize: 12,
              color: "var(--text-primary)",
            }}
          />
        </motion.div>

        <div className="ml-auto flex items-center gap-2">
          {/* Theme toggle — cosmetic */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="w-9 h-9 rounded-xl flex items-center justify-center"
            style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}
          >
            <Moon size={14} style={{ color: "var(--text-muted)" }} />
          </motion.button>

          {/* Bell */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setNotifOpen(true)}
            className="w-9 h-9 rounded-xl flex items-center justify-center relative"
            style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}
          >
            <Bell size={14} style={{ color: "var(--text-muted)" }} />
            {unreadCount > 0 && (
              <span
                className="absolute -top-1 -right-1 w-4 h-4 rounded-full flex items-center justify-center"
                style={{
                  background: "var(--neon-cyan)",
                  fontFamily: '"Geist Mono", monospace',
                  fontSize: 9,
                  color: "#000",
                  fontWeight: 700,
                  boxShadow: "0 0 8px rgba(0,245,255,0.6)",
                }}
              >
                {unreadCount}
              </span>
            )}
          </motion.button>

          {/* Avatar */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="w-9 h-9 rounded-full flex items-center justify-center cursor-pointer"
            style={{
              background: "rgba(0,245,255,0.1)",
              border: "1.5px solid var(--neon-cyan)",
              boxShadow: "0 0 10px rgba(0,245,255,0.25)",
              fontFamily: '"Bebas Neue", monospace',
              fontSize: 14,
              color: "var(--neon-cyan)",
              letterSpacing: "0.05em",
            }}
          >
            AS
          </motion.div>
        </div>
      </header>

      <AnimatePresence>
        {notifOpen && (
          <NotificationPanel
            notifications={notifs}
            onClose={() => setNotifOpen(false)}
            onMarkAllRead={markAllRead}
          />
        )}
      </AnimatePresence>
    </>
  );
}
