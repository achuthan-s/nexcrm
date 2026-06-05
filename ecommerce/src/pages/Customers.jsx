import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, X, MapPin, Calendar, ShoppingBag, ChevronDown } from "lucide-react";
import EngagementArc from "../components/EngagementArc";
import { customers } from "../data/mockData";

const SEG = {
  VIP: { color: "#FFB800", bg: "rgba(255,184,0,0.08)", border: "rgba(255,184,0,0.25)", grad: "rgba(255,184,0,0.12)" },
  Regular: { color: "#00F5FF", bg: "rgba(0,245,255,0.08)", border: "rgba(0,245,255,0.25)", grad: "rgba(0,245,255,0.10)" },
  "At-Risk": { color: "#FF3366", bg: "rgba(255,51,102,0.08)", border: "rgba(255,51,102,0.25)", grad: "rgba(255,51,102,0.10)" },
  New: { color: "#00FF88", bg: "rgba(0,255,136,0.08)", border: "rgba(0,255,136,0.25)", grad: "rgba(0,255,136,0.10)" },
};

const AVATAR_PALETTE = ["#00F5FF","#FFB800","#00FF88","#FF3366","#A78BFA","#F97316","#06B6D4"];

function getInitials(name) { return name.split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase(); }
function avatarColor(name) { let h = 0; for (const c of name) h = c.charCodeAt(0) + ((h << 5) - h); return AVATAR_PALETTE[Math.abs(h) % AVATAR_PALETTE.length]; }

function highlight(text, q) {
  if (!q.trim()) return text;
  const re = new RegExp(`(${q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")})`, "gi");
  return text.split(re).map((p, i) => re.test(p) ? <mark key={i} className="hit">{p}</mark> : p);
}

function DetailPanel({ customer, onClose }) {
  const s = SEG[customer.segment] || SEG.Regular;
  const ac = avatarColor(customer.name);
  const totalOrders = customer.purchaseHistory.length;
  const avgOrder = totalOrders > 0 ? Math.round(customer.purchaseHistory.reduce((a, b) => a + b.amount, 0) / totalOrders) : 0;
  const daysSince = Math.round((Date.now() - new Date(customer.lastPurchase)) / 86400000);
  const predictedLTV = Math.round(customer.lifetimeValue * 1.35);

  return (
    <>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
        className="fixed inset-0 z-40" style={{ background: "rgba(0,0,0,0.6)", backdropFilter: "blur(6px)" }}
        onClick={onClose}
      />
      <motion.div
        initial={{ x: 420 }} animate={{ x: 0 }} exit={{ x: 420 }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
        className="fixed right-0 top-0 bottom-0 z-50 overflow-y-auto"
        style={{
          width: 420,
          background: "rgba(5,10,18,0.97)",
          backdropFilter: "blur(32px)",
          borderLeft: "1px solid rgba(0,245,255,0.2)",
          boxShadow: "-4px 0 40px rgba(0,0,0,0.7)",
        }}
      >
        {/* Header */}
        <div className="px-6 pt-6 pb-5" style={{ borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center gap-4">
              <div
                className="w-20 h-20 rounded-2xl flex items-center justify-center flex-shrink-0"
                style={{
                  background: `${ac}15`,
                  border: `2px solid ${s.color}`,
                  boxShadow: `0 0 20px ${s.color}30`,
                  fontFamily: '"Bebas Neue", monospace',
                  fontSize: 28,
                  color: ac,
                  letterSpacing: "0.04em",
                }}
              >
                {getInitials(customer.name)}
              </div>
              <div>
                <h2 style={{ fontFamily: '"Bebas Neue", monospace', fontSize: 32, color: "#fff", letterSpacing: "-0.01em", lineHeight: 1 }}>
                  {customer.name}
                </h2>
                <p style={{ fontFamily: '"Geist Mono", monospace', fontSize: 11, color: "var(--text-muted)", marginTop: 3 }}>{customer.email}</p>
                <span
                  className="inline-block mt-2 px-2.5 py-0.5 rounded-full"
                  style={{ background: s.bg, color: s.color, border: `1px solid ${s.border}`, fontFamily: '"Geist Mono", monospace', fontSize: 10, letterSpacing: "0.08em", boxShadow: `0 0 6px ${s.color}30` }}
                >
                  {customer.segment}
                </span>
              </div>
            </div>
            <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }} onClick={onClose}
              className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
              style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)" }}
            >
              <X size={14} style={{ color: "var(--text-muted)" }} />
            </motion.button>
          </div>

          {/* Engagement arc (large) */}
          <div className="flex justify-center mt-2">
            <EngagementArc score={customer.engagementScore} size={160} strokeWidth={10} />
          </div>
        </div>

        {/* Stats grid */}
        <div className="px-6 py-5 grid grid-cols-2 gap-3" style={{ borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
          {[
            { label: "TOTAL ORDERS", value: totalOrders, color: "var(--neon-cyan)" },
            { label: "AVG ORDER VALUE", value: `₹${avgOrder.toLocaleString("en-IN")}`, color: "var(--neon-amber)" },
            { label: "DAYS SINCE PURCHASE", value: daysSince, color: "var(--neon-red)" },
            { label: "PREDICTED LTV", value: `₹${(predictedLTV / 1000).toFixed(0)}K`, color: "var(--neon-green)" },
          ].map(({ label, value, color }) => (
            <div key={label} className="glass p-3 rounded-xl" style={{ borderColor: "rgba(255,255,255,0.05)" }}>
              <p style={{ fontFamily: '"Geist Mono", monospace', fontSize: 9, color: "var(--text-dim)", letterSpacing: "0.1em" }}>{label}</p>
              <p style={{ fontFamily: '"Bebas Neue", monospace', fontSize: 22, color, marginTop: 4, filter: `drop-shadow(0 0 4px ${color}80)` }}>{value}</p>
            </div>
          ))}
        </div>

        {/* Details */}
        <div className="px-6 py-4 space-y-2.5" style={{ borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
          {[
            { Icon: MapPin, text: customer.city },
            { Icon: Calendar, text: `Joined ${customer.joinedDate}` },
            { Icon: ShoppingBag, text: `Last purchase: ${customer.lastPurchase}` },
          ].map(({ Icon, text }) => (
            <div key={text} className="flex items-center gap-2.5" style={{ fontFamily: '"Geist Mono", monospace', fontSize: 12, color: "var(--text-muted)" }}>
              <Icon size={13} style={{ color: "var(--text-dim)", flexShrink: 0 }} />
              {text}
            </div>
          ))}
        </div>

        {/* Tags */}
        <div className="px-6 py-4" style={{ borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
          <p style={{ fontFamily: '"Geist Mono", monospace', fontSize: 9, color: "var(--text-dim)", letterSpacing: "0.15em", marginBottom: 10 }}>TAGS</p>
          <div className="flex flex-wrap gap-2">
            {customer.tags.map((tag) => (
              <span
                key={tag}
                className="px-2.5 py-1 rounded-lg"
                style={{ background: "rgba(0,245,255,0.06)", color: "var(--neon-cyan)", border: "1px solid rgba(0,245,255,0.2)", fontFamily: '"Geist Mono", monospace', fontSize: 10 }}
              >
                #{tag}
              </span>
            ))}
          </div>
        </div>

        {/* Purchase history timeline */}
        <div className="px-6 py-4 pb-24">
          <p style={{ fontFamily: '"Geist Mono", monospace', fontSize: 9, color: "var(--text-dim)", letterSpacing: "0.15em", marginBottom: 14 }}>PURCHASE HISTORY</p>
          <div className="relative pl-6">
            {/* Timeline line */}
            <div style={{ position: "absolute", left: 8, top: 6, bottom: 6, width: 1, background: "linear-gradient(180deg, var(--neon-cyan), transparent)" }} />
            <div className="space-y-5">
              {customer.purchaseHistory.map((p, i) => (
                <div key={i} className="relative">
                  {/* Node */}
                  <div style={{ position: "absolute", left: -22, top: 4, width: 8, height: 8, borderRadius: "50%", background: p.status === "Delivered" ? "var(--neon-green)" : p.status === "Returned" ? "var(--neon-red)" : "var(--neon-amber)", boxShadow: `0 0 6px ${p.status === "Delivered" ? "var(--neon-green)" : p.status === "Returned" ? "var(--neon-red)" : "var(--neon-amber)"}` }} />
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p style={{ fontFamily: '"Geist Mono", monospace', fontSize: 12, color: "var(--text-primary)" }}>{p.item}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <span style={{ fontFamily: '"Geist Mono", monospace', fontSize: 10, color: "var(--text-dim)" }}>{p.date}</span>
                        <span
                          className="px-1.5 py-0.5 rounded"
                          style={{
                            fontFamily: '"Geist Mono", monospace',
                            fontSize: 9,
                            background: p.status === "Delivered" ? "rgba(0,255,136,0.1)" : p.status === "Returned" ? "rgba(255,51,102,0.1)" : "rgba(255,184,0,0.1)",
                            color: p.status === "Delivered" ? "var(--neon-green)" : p.status === "Returned" ? "var(--neon-red)" : "var(--neon-amber)",
                          }}
                        >
                          {p.status}
                        </span>
                      </div>
                    </div>
                    <span style={{ fontFamily: '"Bebas Neue", monospace', fontSize: 18, color: "var(--neon-amber)", flexShrink: 0 }}>₹{p.amount.toLocaleString("en-IN")}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sticky CTA */}
        <div
          className="fixed bottom-0"
          style={{ width: 420, padding: "16px 24px", background: "rgba(5,10,18,0.95)", borderTop: "1px solid rgba(255,255,255,0.06)" }}
        >
          <motion.button
            whileHover={{ background: "var(--neon-cyan)", color: "#000", boxShadow: "0 0 20px rgba(0,245,255,0.4)" }}
            whileTap={{ scale: 0.98 }}
            className="w-full py-3 rounded-xl"
            style={{
              background: "transparent",
              border: "1px solid var(--neon-cyan)",
              color: "var(--neon-cyan)",
              fontFamily: '"Geist Mono", monospace',
              fontSize: 12,
              letterSpacing: "0.1em",
              cursor: "pointer",
              transition: "all 0.2s ease",
            }}
          >
            CREATE CAMPAIGN FOR {getInitials(customer.name)}
          </motion.button>
        </div>
      </motion.div>
    </>
  );
}

const pageVariants = { initial: { opacity: 0, x: 20 }, in: { opacity: 1, x: 0 }, out: { opacity: 0, x: -20 } };

export default function Customers() {
  const [query, setQuery] = useState("");
  const [segFilter, setSegFilter] = useState("All");
  const [selected, setSelected] = useState(null);

  const filtered = useMemo(() => {
    return customers.filter((c) => {
      const q = query.toLowerCase();
      const matchQ = !q || c.name.toLowerCase().includes(q) || c.city.toLowerCase().includes(q) || c.segment.toLowerCase().includes(q) || c.email.toLowerCase().includes(q);
      const matchS = segFilter === "All" || c.segment === segFilter;
      return matchQ && matchS;
    });
  }, [query, segFilter]);

  return (
    <motion.div variants={pageVariants} initial="initial" animate="in" exit="out" transition={{ duration: 0.3 }}>
      <div className="space-y-5">
        {/* Header */}
        <div>
          <h1 style={{ fontFamily: '"Bebas Neue", monospace', fontSize: 52, color: "#fff", letterSpacing: "-0.03em", lineHeight: 1 }}>Customers</h1>
          <p style={{ fontFamily: '"Geist Mono", monospace', fontSize: 13, color: "var(--neon-cyan)", marginTop: 4 }}>
            {filtered.length.toLocaleString("en-IN")} profiles tracked
          </p>
        </div>

        {/* Controls */}
        <div className="glass p-4 flex items-center gap-4">
          {/* Search */}
          <div className="flex items-center gap-2.5 px-4 py-2 flex-1 max-w-xs rounded-full" style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}>
            <Search size={13} style={{ color: "var(--neon-cyan)", flexShrink: 0 }} />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by name, city or segment..."
              className="bg-transparent outline-none flex-1"
              style={{ fontFamily: '"Geist Mono", monospace', fontSize: 12, color: "var(--text-primary)" }}
            />
            {query && (
              <motion.button whileTap={{ scale: 0.9 }} onClick={() => setQuery("")}>
                <X size={11} style={{ color: "var(--text-dim)" }} />
              </motion.button>
            )}
          </div>

          {/* Filter pills */}
          <div className="flex items-center gap-2">
            {["All", "VIP", "Regular", "At-Risk", "New"].map((seg) => {
              const active = segFilter === seg;
              const c = SEG[seg];
              return (
                <motion.button
                  key={seg}
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={() => setSegFilter(seg)}
                  className="px-3 py-1.5 rounded-full"
                  style={{
                    background: active ? (c ? c.color : "var(--neon-cyan)") : "rgba(255,255,255,0.04)",
                    color: active ? "#000" : "var(--text-muted)",
                    border: `1px solid ${active ? "transparent" : "rgba(255,255,255,0.08)"}`,
                    fontFamily: '"Geist Mono", monospace',
                    fontSize: 11,
                    cursor: "pointer",
                    boxShadow: active ? `0 0 12px ${c ? c.color : "var(--neon-cyan)"}60` : "none",
                    transition: "all 0.15s ease",
                  }}
                >
                  {seg}
                </motion.button>
              );
            })}
          </div>

          {/* Count */}
          <div className="ml-auto flex items-center gap-2">
            <span style={{ fontFamily: '"Geist Mono", monospace', fontSize: 11, color: "var(--text-muted)" }}>
              {filtered.length} shown
            </span>
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-3 gap-4">
          <AnimatePresence>
            {filtered.map((c, i) => {
              const s = SEG[c.segment] || SEG.Regular;
              const ac = avatarColor(c.name);
              return (
                <motion.div
                  key={c.id}
                  layout
                  initial={{ opacity: 0, y: 20, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ delay: Math.min(i * 0.025, 0.4) }}
                  whileHover={{ y: -8, scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setSelected(c)}
                  className="glass relative overflow-hidden cursor-pointer"
                  style={{
                    transition: "border-color 0.2s ease, box-shadow 0.2s ease",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = `${s.color}50`;
                    e.currentTarget.style.boxShadow = `0 8px 32px rgba(0,0,0,0.4), 0 0 20px ${s.color}15`;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = "var(--glass-border)";
                    e.currentTarget.style.boxShadow = "0 8px 32px rgba(0,0,0,0.4)";
                  }}
                >
                  {/* Segment banner */}
                  <div style={{ height: 48, background: `linear-gradient(135deg, ${s.grad}, transparent)`, position: "relative" }}>
                    {/* Avatar overlapping banner */}
                    <div style={{ position: "absolute", bottom: -24, left: 16 }}>
                      <div
                        className="w-12 h-12 rounded-full flex items-center justify-center"
                        style={{
                          background: `${ac}15`,
                          border: `2px solid ${s.color}`,
                          boxShadow: `0 0 12px ${s.color}40`,
                          fontFamily: '"Bebas Neue", monospace',
                          fontSize: 17,
                          color: ac,
                          letterSpacing: "0.04em",
                        }}
                      >
                        {getInitials(c.name)}
                      </div>
                    </div>
                    {/* Segment badge */}
                    <div className="absolute top-3 right-3">
                      <span
                        className="px-2 py-0.5 rounded-full"
                        style={{ background: s.bg, color: s.color, border: `1px solid ${s.border}`, fontFamily: '"Geist Mono", monospace', fontSize: 9, letterSpacing: "0.08em", boxShadow: `0 0 6px ${s.color}30` }}
                      >
                        {c.segment}
                      </span>
                    </div>
                  </div>

                  {/* Body */}
                  <div className="px-4 pb-4 pt-8">
                    <h3 style={{ fontFamily: '"Bebas Neue", monospace', fontSize: 20, color: "#fff", letterSpacing: "0.01em", lineHeight: 1 }}>
                      {highlight(c.name, query)}
                    </h3>
                    <p style={{ fontFamily: '"Geist Mono", monospace', fontSize: 10, color: "var(--text-muted)", marginTop: 2 }}>{c.email}</p>
                    <div className="flex items-center gap-1.5 mt-1">
                      <MapPin size={10} style={{ color: "var(--text-dim)" }} />
                      <span style={{ fontFamily: '"Geist Mono", monospace', fontSize: 10, color: "var(--text-muted)" }}>
                        {highlight(c.city, query)}
                      </span>
                    </div>

                    {/* Metrics */}
                    <div className="grid grid-cols-3 gap-2 mt-4 pt-3" style={{ borderTop: "1px solid rgba(255,255,255,0.05)" }}>
                      <div>
                        <p style={{ fontFamily: '"Geist Mono", monospace', fontSize: 9, color: "var(--text-dim)", letterSpacing: "0.08em" }}>LTV</p>
                        <p style={{ fontFamily: '"Geist Mono", monospace', fontSize: 12, color: "var(--neon-amber)", fontWeight: 500, marginTop: 2 }}>
                          ₹{(c.lifetimeValue / 1000).toFixed(0)}K
                        </p>
                      </div>
                      <div>
                        <p style={{ fontFamily: '"Geist Mono", monospace', fontSize: 9, color: "var(--text-dim)", letterSpacing: "0.08em" }}>ORDERS</p>
                        <p style={{ fontFamily: '"Geist Mono", monospace', fontSize: 12, color: "var(--neon-cyan)", fontWeight: 500, marginTop: 2 }}>
                          {c.purchaseHistory.length}
                        </p>
                      </div>
                      <div>
                        <p style={{ fontFamily: '"Geist Mono", monospace', fontSize: 9, color: "var(--text-dim)", letterSpacing: "0.08em" }}>LAST</p>
                        <p style={{ fontFamily: '"Geist Mono", monospace', fontSize: 9, color: "var(--text-muted)", marginTop: 2 }}>
                          {c.lastPurchase.slice(5)}
                        </p>
                      </div>
                    </div>

                    {/* Engagement arc */}
                    <div className="mt-3">
                      <p style={{ fontFamily: '"Geist Mono", monospace', fontSize: 9, color: "var(--text-dim)", letterSpacing: "0.1em", marginBottom: 4 }}>ENGAGEMENT</p>
                      <EngagementArc score={c.engagementScore} size={80} strokeWidth={6} small />
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </div>

      {/* Detail panel */}
      <AnimatePresence>
        {selected && <DetailPanel customer={selected} onClose={() => setSelected(null)} />}
      </AnimatePresence>
    </motion.div>
  );
}
