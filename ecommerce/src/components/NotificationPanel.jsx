import { motion } from "framer-motion";
import { X, Megaphone, Users, AlertTriangle, TrendingUp, Star, ChevronRight } from "lucide-react";

const TYPE_ICONS = {
  campaign: Megaphone,
  customer: Users,
  alert: AlertTriangle,
  drop: AlertTriangle,
  revenue: TrendingUp,
  segment: Users,
};

export default function NotificationPanel({ notifications, onClose, onMarkAllRead }) {
  const unread = notifications.filter((n) => !n.read).length;

  const container = {
    hidden: {},
    show: { transition: { staggerChildren: 0.05 } },
  };
  const item = {
    hidden: { x: 30, opacity: 0 },
    show: { x: 0, opacity: 1 },
  };

  return (
    <>
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-40"
        style={{ background: "rgba(0,0,0,0.5)", backdropFilter: "blur(4px)" }}
        onClick={onClose}
      />

      {/* Panel */}
      <motion.div
        initial={{ x: 380, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        exit={{ x: 380, opacity: 0 }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
        className="fixed right-0 top-0 bottom-0 z-50 flex flex-col"
        style={{
          width: 380,
          background: "rgba(5,10,18,0.95)",
          backdropFilter: "blur(32px)",
          WebkitBackdropFilter: "blur(32px)",
          borderLeft: "1px solid rgba(0,245,255,0.15)",
          boxShadow: "-4px 0 40px rgba(0,0,0,0.6)",
        }}
      >
        {/* Header */}
        <div
          className="px-6 py-5 flex-shrink-0"
          style={{ borderBottom: "1px solid rgba(255,255,255,0.05)" }}
        >
          <div className="flex items-start justify-between mb-3">
            <div>
              <h2 style={{ fontFamily: '"Bebas Neue", monospace', fontSize: 28, color: "var(--text-primary)", letterSpacing: "0.05em" }}>
                Notifications
              </h2>
            </div>
            <div className="flex items-center gap-2 mt-1">
              {unread > 0 && (
                <button
                  onClick={onMarkAllRead}
                  style={{
                    fontFamily: '"Geist Mono", monospace',
                    fontSize: 10,
                    color: "var(--neon-cyan)",
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    textDecoration: "underline",
                    letterSpacing: "0.04em",
                  }}
                >
                  MARK ALL READ
                </button>
              )}
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={onClose}
                className="w-8 h-8 rounded-lg flex items-center justify-center"
                style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)" }}
              >
                <X size={14} style={{ color: "var(--text-muted)" }} />
              </motion.button>
            </div>
          </div>

          {/* Unread badge */}
          {unread > 0 && (
            <div
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full"
              style={{
                border: "1px solid rgba(0,245,255,0.3)",
                boxShadow: "0 0 8px rgba(0,245,255,0.15)",
              }}
            >
              <span
                className="pulse-dot w-1.5 h-1.5 rounded-full"
                style={{ background: "var(--neon-cyan)", color: "var(--neon-cyan)" }}
              />
              <span style={{ fontFamily: '"Geist Mono", monospace', fontSize: 10, color: "var(--neon-cyan)", letterSpacing: "0.08em" }}>
                {unread} UNREAD
              </span>
            </div>
          )}

          {/* Cyan gradient divider */}
          <div
            style={{
              height: 1,
              marginTop: 14,
              background: "linear-gradient(90deg, var(--neon-cyan), transparent)",
              boxShadow: "0 0 6px rgba(0,245,255,0.3)",
            }}
          />
        </div>

        {/* List */}
        <motion.div
          className="flex-1 overflow-y-auto p-4 space-y-2"
          variants={container}
          initial="hidden"
          animate="show"
        >
          {notifications.map((notif) => {
            const Icon = TYPE_ICONS[notif.type] || Star;
            return (
              <motion.div
                key={notif.id}
                variants={item}
                whileHover={{ scale: 1.01, x: 2 }}
                className="flex items-start gap-3 p-3.5 rounded-xl cursor-pointer"
                style={{
                  background: notif.read ? "transparent" : "rgba(0,245,255,0.03)",
                  border: `1px solid ${notif.read ? "rgba(255,255,255,0.05)" : "rgba(255,255,255,0.07)"}`,
                  borderLeft: `2px solid ${notif.read ? "transparent" : notif.color}`,
                  boxShadow: notif.read ? "none" : `inset -1px 0 0 ${notif.color}20`,
                }}
              >
                {/* Icon */}
                <div style={{ position: "relative", flexShrink: 0 }}>
                  <div
                    className="w-8 h-8 rounded-lg flex items-center justify-center"
                    style={{
                      background: `${notif.color}15`,
                      border: `1px solid ${notif.color}30`,
                    }}
                  >
                    <Icon size={13} style={{ color: notif.color, filter: `drop-shadow(0 0 4px ${notif.color})` }} />
                  </div>
                  {!notif.read && (
                    <div
                      className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full"
                      style={{ background: "var(--neon-cyan)", boxShadow: "0 0 4px var(--neon-cyan)" }}
                    />
                  )}
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <p
                    style={{
                      fontFamily: '"Geist Mono", monospace',
                      fontSize: 11,
                      fontWeight: 600,
                      color: notif.read ? "var(--text-muted)" : "var(--text-primary)",
                      letterSpacing: "0.04em",
                    }}
                  >
                    {notif.title}
                  </p>
                  <p
                    style={{
                      fontFamily: '"Geist Mono", monospace',
                      fontSize: 11,
                      color: "var(--text-muted)",
                      marginTop: 3,
                      lineHeight: 1.5,
                    }}
                  >
                    {notif.body}
                  </p>
                  <p
                    style={{
                      fontFamily: '"Geist Mono", monospace',
                      fontSize: 10,
                      color: notif.read ? "var(--text-dim)" : notif.color,
                      marginTop: 5,
                    }}
                  >
                    {notif.time}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Footer */}
        <div style={{ borderTop: "1px solid rgba(255,255,255,0.05)", flexShrink: 0 }}>
          <motion.button
            whileHover={{ background: "rgba(0,245,255,0.08)" }}
            whileTap={{ scale: 0.99 }}
            className="w-full flex items-center justify-center gap-2 py-4"
            style={{
              background: "transparent",
              border: "none",
              cursor: "pointer",
            }}
          >
            <span style={{ fontFamily: '"Geist Mono", monospace', fontSize: 11, color: "var(--neon-cyan)", letterSpacing: "0.08em" }}>
              VIEW ALL ACTIVITY
            </span>
            <ChevronRight size={12} style={{ color: "var(--neon-cyan)" }} />
          </motion.button>
        </div>
      </motion.div>
    </>
  );
}
