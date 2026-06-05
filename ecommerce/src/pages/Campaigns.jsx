import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, X, MessageCircle, Mail, Phone, CheckCircle, Clock, Loader } from "lucide-react";
import { BarChart, Bar, XAxis, Tooltip, ResponsiveContainer, Cell } from "recharts";
import { campaigns } from "../data/mockData";
import Toast from "../components/Toast";

function InstagramIcon({ size = 16, style }) {
  const c = (style && style.color) || "#EC4899";
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <circle cx="12" cy="12" r="3.5" />
      <circle cx="17.5" cy="6.5" r="1" fill={c} stroke="none" />
    </svg>
  );
}

const CHANNEL = {
  WhatsApp: { Icon: MessageCircle, color: "#00D964", label: "WhatsApp" },
  Email: { Icon: Mail, color: "#3B82F6", label: "Email" },
  SMS: { Icon: Phone, color: "#FFB800", label: "SMS" },
  Instagram: { Icon: InstagramIcon, color: "#EC4899", label: "Instagram" },
};

const STATUS = {
  Active: { color: "#00FF88", dot: true },
  Scheduled: { color: "#3B82F6", dot: false },
  Completed: { color: "rgba(232,244,253,0.2)", dot: false },
};

function CampaignCard({ campaign, delay }) {
  const ch = CHANNEL[campaign.channel] || CHANNEL.Email;
  const st = STATUS[campaign.status] || STATUS.Completed;
  const ChIcon = ch.Icon;

  const chartData = [
    { label: "Sent", v: campaign.sent, color: "#3B82F6" },
    { label: "Opened", v: campaign.opened, color: "#00F5FF" },
    { label: "Clicked", v: campaign.clicked, color: "#FFB800" },
    { label: "Converted", v: campaign.converted, color: "#00FF88" },
  ];

  const openRate = campaign.sent > 0 ? ((campaign.opened / campaign.sent) * 100).toFixed(1) : null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: delay * 0.07 }}
      whileHover={{ y: -4, scale: 1.01 }}
      className="glass overflow-hidden"
    >
      {/* Top accent line */}
      <div style={{ height: 2 }}>
        {campaign.status === "Active" ? (
          <div className="active-line h-full" />
        ) : campaign.status === "Scheduled" ? (
          <div style={{ height: 2, background: "#3B82F6", boxShadow: "0 0 6px rgba(59,130,246,0.5)" }} />
        ) : (
          <div style={{ height: 2, background: "rgba(255,255,255,0.1)" }} />
        )}
      </div>

      <div className="p-5">
        {/* Header */}
        <div className="flex items-start justify-between gap-3 mb-4">
          <div>
            <h3 style={{ fontFamily: '"Bebas Neue", monospace', fontSize: 22, color: "#fff", letterSpacing: "0.01em", lineHeight: 1.1 }}>
              {campaign.name}
            </h3>
            <div className="flex items-center gap-2 mt-1.5">
              {/* Status badge */}
              <div className="flex items-center gap-1.5">
                {st.dot && (
                  <span className="pulse-dot w-1.5 h-1.5 rounded-full" style={{ background: st.color, color: st.color }} />
                )}
                {!st.dot && <span className="w-1.5 h-1.5 rounded-full" style={{ background: st.color }} />}
                <span style={{ fontFamily: '"Geist Mono", monospace', fontSize: 10, color: st.color }}>{campaign.status}</span>
              </div>
              <span style={{ color: "var(--text-dim)", fontSize: 10 }}>·</span>
              <span style={{ fontFamily: '"Geist Mono", monospace', fontSize: 10, color: "var(--text-dim)" }}>{campaign.date}</span>
            </div>
          </div>
          <span
            className="px-2 py-0.5 rounded-full flex-shrink-0"
            style={{ background: "rgba(255,255,255,0.04)", color: "var(--text-muted)", border: "1px solid rgba(255,255,255,0.08)", fontFamily: '"Geist Mono", monospace', fontSize: 9 }}
          >
            {campaign.segment}
          </span>
        </div>

        {/* Channel badge */}
        <div className="flex items-center gap-2 mb-4">
          <motion.div
            whileHover={{ scale: 1.08, boxShadow: `0 0 12px ${ch.color}40` }}
            className="flex items-center gap-2 px-3 py-1.5 rounded-xl"
            style={{ background: `${ch.color}10`, border: `1px solid ${ch.color}30` }}
          >
            <ChIcon size={14} style={{ color: ch.color, filter: `drop-shadow(0 0 4px ${ch.color})` }} />
            <span style={{ fontFamily: '"Geist Mono", monospace', fontSize: 11, color: ch.color }}>{ch.label}</span>
          </motion.div>
        </div>

        {/* Message preview */}
        <div className="flex gap-2 mb-4 pl-3" style={{ borderLeft: "2px solid rgba(0,245,255,0.2)" }}>
          <p style={{ fontFamily: '"Geist Mono", monospace', fontSize: 11, color: "var(--text-muted)", fontStyle: "italic", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
            "{campaign.message}"
          </p>
        </div>

        {/* Stats 2×2 */}
        {campaign.sent > 0 && (
          <div className="grid grid-cols-4 gap-2 mb-4">
            {[
              { label: "SENT", value: campaign.sent, color: "#3B82F6" },
              { label: "OPENED", value: campaign.opened, color: "#00F5FF" },
              { label: "CLICKED", value: campaign.clicked, color: "#FFB800" },
              { label: "CONVERTED", value: campaign.converted, color: "#00FF88" },
            ].map(({ label, value, color }) => (
              <div key={label} className="glass rounded-xl p-2 text-center" style={{ borderColor: "rgba(255,255,255,0.04)" }}>
                <p style={{ fontFamily: '"Geist Mono", monospace', fontSize: 8, color: "var(--text-dim)", letterSpacing: "0.08em" }}>{label}</p>
                <p style={{ fontFamily: '"Bebas Neue", monospace', fontSize: 22, color, lineHeight: 1.2, filter: `drop-shadow(0 0 4px ${color}80)` }}>
                  {value >= 1000 ? `${(value / 1000).toFixed(1)}K` : value}
                </p>
                {/* Progress bar */}
                <div className="mt-1 h-0.5 rounded-full" style={{ background: "rgba(255,255,255,0.05)" }}>
                  <div
                    style={{
                      height: "100%",
                      width: `${(value / campaign.sent) * 100}%`,
                      background: `linear-gradient(90deg, #00F5FF, #00FF88)`,
                      borderRadius: 9999,
                      transition: "width 1.2s ease",
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Mini bar chart */}
        {campaign.sent > 0 && (
          <div className="mb-4" style={{ height: 56 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} barSize={18}>
                <XAxis dataKey="label" tick={{ fill: "rgba(232,244,253,0.3)", fontSize: 9, fontFamily: "Geist Mono" }} axisLine={false} tickLine={false} />
                <Tooltip
                  cursor={{ fill: "rgba(255,255,255,0.03)" }}
                  contentStyle={{ background: "rgba(5,10,18,0.95)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 8, fontFamily: "Geist Mono", fontSize: 11 }}
                />
                <Bar dataKey="v" radius={[3, 3, 0, 0]}>
                  {chartData.map((e, i) => <Cell key={i} fill={e.color} fillOpacity={0.85} />)}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}

        {/* Open rate highlight */}
        {openRate && (
          <div className="flex items-end justify-between pt-3" style={{ borderTop: "1px solid rgba(255,255,255,0.05)" }}>
            <div>
              <span style={{ fontFamily: '"Bebas Neue", monospace', fontSize: 36, color: "var(--neon-amber)", filter: "drop-shadow(0 0 8px rgba(255,184,0,0.4))" }}>{openRate}%</span>
              <span style={{ fontFamily: '"Geist Mono", monospace', fontSize: 10, color: "var(--text-muted)", marginLeft: 6 }}>OPEN RATE</span>
            </div>
            {campaign.revenue > 0 && (
              <span style={{ fontFamily: '"Geist Mono", monospace', fontSize: 12, color: "var(--neon-green)" }}>
                ₹{(campaign.revenue / 100000).toFixed(1)}L revenue
              </span>
            )}
          </div>
        )}
      </div>
    </motion.div>
  );
}

// ─── Create Campaign Modal ────────────────────────────────────────────────────
function CreateModal({ onClose, onSuccess }) {
  const [form, setForm] = useState({ name: "", channel: "WhatsApp", segment: "All", message: "", date: "", priority: "Normal" });
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => { setLoading(false); onSuccess(); }, 1500);
  };

  const channels = ["WhatsApp", "Email", "SMS", "Instagram"];
  const priorities = ["Normal", "High", "Urgent"];
  const priorityColors = { Normal: "var(--neon-cyan)", High: "var(--neon-amber)", Urgent: "var(--neon-red)" };

  return (
    <>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
        className="fixed inset-0 z-40" style={{ background: "rgba(0,0,0,0.7)", backdropFilter: "blur(8px)" }}
        onClick={onClose}
      />
      <div className="fixed inset-0 z-50 flex items-center justify-center p-6 pointer-events-none">
        <motion.div
          initial={{ scale: 0.9, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.9, opacity: 0 }}
          transition={{ type: "spring", damping: 28, stiffness: 320 }}
          className="glass pointer-events-auto"
          style={{ width: "100%", maxWidth: 560, borderColor: "rgba(0,245,255,0.15)", boxShadow: "0 0 60px rgba(0,0,0,0.8)" }}
        >
          <div className="p-8">
            {/* Header */}
            <div className="flex items-center justify-between mb-2">
              <h2 style={{ fontFamily: '"Bebas Neue", monospace', fontSize: 32, color: "#fff", letterSpacing: "0.03em" }}>NEW CAMPAIGN</h2>
              <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }} onClick={onClose}
                className="w-8 h-8 rounded-lg flex items-center justify-center"
                style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)" }}
              >
                <X size={14} style={{ color: "var(--text-muted)" }} />
              </motion.button>
            </div>
            {/* Cyan divider */}
            <div style={{ height: 1, background: "linear-gradient(90deg, var(--neon-cyan), transparent)", boxShadow: "0 0 6px rgba(0,245,255,0.3)", marginBottom: 24 }} />

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Campaign name */}
              <div>
                <label style={{ fontFamily: '"Geist Mono", monospace', fontSize: 10, color: "var(--text-dim)", letterSpacing: "0.1em", display: "block", marginBottom: 6 }}>CAMPAIGN NAME</label>
                <input
                  required value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                  placeholder="e.g. Diwali Flash Sale"
                  className="w-full px-4 py-2.5 rounded-xl outline-none"
                  style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", color: "var(--text-primary)", fontFamily: '"Geist Mono", monospace', fontSize: 13, transition: "border-color 0.2s" }}
                  onFocus={(e) => e.target.style.borderColor = "rgba(0,245,255,0.4)"}
                  onBlur={(e) => e.target.style.borderColor = "rgba(255,255,255,0.08)"}
                />
              </div>

              {/* Channel selection */}
              <div>
                <label style={{ fontFamily: '"Geist Mono", monospace', fontSize: 10, color: "var(--text-dim)", letterSpacing: "0.1em", display: "block", marginBottom: 8 }}>CHANNEL</label>
                <div className="grid grid-cols-4 gap-2">
                  {channels.map((ch) => {
                    const cfg = CHANNEL[ch];
                    const ChIcon = cfg.Icon;
                    const active = form.channel === ch;
                    return (
                      <motion.button
                        key={ch} type="button" whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}
                        onClick={() => setForm((f) => ({ ...f, channel: ch }))}
                        className="flex flex-col items-center gap-1.5 py-3 rounded-xl"
                        style={{
                          background: active ? `${cfg.color}12` : "rgba(255,255,255,0.03)",
                          border: `1px solid ${active ? cfg.color : "rgba(255,255,255,0.06)"}`,
                          boxShadow: active ? `0 0 12px ${cfg.color}30` : "none",
                          cursor: "pointer",
                          transition: "all 0.15s ease",
                        }}
                      >
                        <ChIcon size={16} style={{ color: active ? cfg.color : "var(--text-dim)", filter: active ? `drop-shadow(0 0 4px ${cfg.color})` : "none" }} />
                        <span style={{ fontFamily: '"Geist Mono", monospace', fontSize: 9, color: active ? cfg.color : "var(--text-dim)" }}>{ch}</span>
                      </motion.button>
                    );
                  })}
                </div>
              </div>

              {/* Segment + Date */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label style={{ fontFamily: '"Geist Mono", monospace', fontSize: 10, color: "var(--text-dim)", letterSpacing: "0.1em", display: "block", marginBottom: 6 }}>TARGET SEGMENT</label>
                  <select
                    value={form.segment} onChange={(e) => setForm((f) => ({ ...f, segment: e.target.value }))}
                    className="w-full px-4 py-2.5 rounded-xl outline-none"
                    style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", color: "var(--text-primary)", fontFamily: '"Geist Mono", monospace', fontSize: 12 }}
                  >
                    {["All","VIP","Regular","At-Risk","New"].map((s) => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>
                <div>
                  <label style={{ fontFamily: '"Geist Mono", monospace', fontSize: 10, color: "var(--text-dim)", letterSpacing: "0.1em", display: "block", marginBottom: 6 }}>SCHEDULE DATE</label>
                  <input
                    type="date" value={form.date} onChange={(e) => setForm((f) => ({ ...f, date: e.target.value }))}
                    className="w-full px-4 py-2.5 rounded-xl outline-none"
                    style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", color: "var(--text-muted)", fontFamily: '"Geist Mono", monospace', fontSize: 12 }}
                  />
                </div>
              </div>

              {/* Message */}
              <div>
                <label style={{ fontFamily: '"Geist Mono", monospace', fontSize: 10, color: "var(--text-dim)", letterSpacing: "0.1em", display: "block", marginBottom: 6 }}>MESSAGE</label>
                <div style={{ position: "relative" }}>
                  <textarea
                    required value={form.message} onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                    placeholder="Write your campaign message…"
                    rows={3}
                    className="w-full px-4 py-2.5 rounded-xl outline-none resize-none"
                    style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", color: "var(--text-primary)", fontFamily: '"Geist Mono", monospace', fontSize: 12 }}
                    onFocus={(e) => e.target.style.borderColor = "rgba(0,245,255,0.4)"}
                    onBlur={(e) => e.target.style.borderColor = "rgba(255,255,255,0.08)"}
                  />
                  <span style={{ position: "absolute", bottom: 8, right: 12, fontFamily: '"Geist Mono", monospace', fontSize: 10, color: "var(--neon-cyan)" }}>
                    {form.message.length}/160
                  </span>
                </div>
              </div>

              {/* Priority */}
              <div>
                <label style={{ fontFamily: '"Geist Mono", monospace', fontSize: 10, color: "var(--text-dim)", letterSpacing: "0.1em", display: "block", marginBottom: 8 }}>PRIORITY</label>
                <div className="flex gap-2">
                  {priorities.map((p) => {
                    const active = form.priority === p;
                    const c = priorityColors[p];
                    return (
                      <motion.button
                        key={p} type="button" whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}
                        onClick={() => setForm((f) => ({ ...f, priority: p }))}
                        className="px-4 py-1.5 rounded-full"
                        style={{
                          background: active ? `${c}15` : "rgba(255,255,255,0.03)",
                          border: `1px solid ${active ? c : "rgba(255,255,255,0.06)"}`,
                          color: active ? c : "var(--text-muted)",
                          fontFamily: '"Geist Mono", monospace',
                          fontSize: 11,
                          cursor: "pointer",
                          boxShadow: active ? `0 0 10px ${c}30` : "none",
                          transition: "all 0.15s ease",
                        }}
                      >
                        {p}
                      </motion.button>
                    );
                  })}
                </div>
              </div>

              {/* Submit */}
              <motion.button
                type="submit"
                whileHover={{ scale: 1.02, boxShadow: "0 0 30px rgba(0,245,255,0.4)" }}
                whileTap={{ scale: 0.98 }}
                className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl"
                style={{
                  background: loading ? "rgba(0,245,255,0.1)" : "var(--neon-cyan)",
                  color: loading ? "var(--neon-cyan)" : "#000",
                  fontFamily: '"Bebas Neue", monospace',
                  fontSize: 18,
                  letterSpacing: "0.08em",
                  cursor: "pointer",
                  border: "none",
                  transition: "all 0.2s ease",
                }}
              >
                {loading ? (
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                  >
                    <Loader size={18} style={{ color: "var(--neon-cyan)" }} />
                  </motion.div>
                ) : (
                  "LAUNCH CAMPAIGN"
                )}
              </motion.button>
            </form>
          </div>
        </motion.div>
      </div>
    </>
  );
}

const pageVariants = { initial: { opacity: 0, x: 20 }, in: { opacity: 1, x: 0 }, out: { opacity: 0, x: -20 } };

export default function Campaigns() {
  const [filter, setFilter] = useState("All");
  const [modalOpen, setModalOpen] = useState(false);
  const [showToast, setShowToast] = useState(false);

  const filtered = filter === "All" ? campaigns : campaigns.filter((c) => c.status === filter);

  const handleSuccess = () => {
    setModalOpen(false);
    setTimeout(() => setShowToast(true), 200);
  };

  return (
    <motion.div variants={pageVariants} initial="initial" animate="in" exit="out" transition={{ duration: 0.3 }}>
      <div className="space-y-5">
        {/* Header */}
        <div className="flex items-end justify-between">
          <div>
            <h1 style={{ fontFamily: '"Bebas Neue", monospace', fontSize: 52, color: "#fff", letterSpacing: "-0.03em", lineHeight: 1 }}>Campaigns</h1>
            <p style={{ fontFamily: '"Geist Mono", monospace', fontSize: 13, color: "var(--neon-cyan)", marginTop: 4 }}>
              {campaigns.length} campaigns · {campaigns.filter((c) => c.status === "Active").length} active
            </p>
          </div>
          <motion.button
            whileHover={{ scale: 1.05, boxShadow: "0 0 20px rgba(0,245,255,0.3)" }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setModalOpen(true)}
            className="flex items-center gap-2 px-5 py-3 rounded-xl"
            style={{
              background: "transparent",
              border: "1px solid var(--neon-cyan)",
              color: "var(--neon-cyan)",
              fontFamily: '"Geist Mono", monospace',
              fontSize: 12,
              letterSpacing: "0.08em",
              cursor: "pointer",
              transition: "all 0.2s ease",
            }}
          >
            <Plus size={14} />
            NEW CAMPAIGN
          </motion.button>
        </div>

        {/* Status tabs */}
        <div className="flex items-center gap-2">
          {["All", "Active", "Scheduled", "Completed"].map((s) => {
            const st = STATUS[s];
            const active = filter === s;
            return (
              <motion.button
                key={s} whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}
                onClick={() => setFilter(s)}
                className="px-4 py-2 rounded-xl"
                style={{
                  background: active ? (st ? `${st.color}15` : "rgba(0,245,255,0.12)") : "rgba(255,255,255,0.03)",
                  color: active ? (st ? st.color : "var(--neon-cyan)") : "var(--text-muted)",
                  border: `1px solid ${active ? (st ? `${st.color}40` : "rgba(0,245,255,0.3)") : "rgba(255,255,255,0.06)"}`,
                  fontFamily: '"Geist Mono", monospace',
                  fontSize: 11,
                  cursor: "pointer",
                  boxShadow: active ? `0 0 12px ${st ? st.color : "var(--neon-cyan)"}25` : "none",
                  transition: "all 0.15s ease",
                }}
              >
                {s}
                <span style={{ marginLeft: 6, opacity: 0.7 }}>
                  {s === "All" ? campaigns.length : campaigns.filter((c) => c.status === s).length}
                </span>
              </motion.button>
            );
          })}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 gap-4">
          {filtered.map((c, i) => <CampaignCard key={c.id} campaign={c} delay={i} />)}
        </div>
      </div>

      <AnimatePresence>
        {modalOpen && <CreateModal onClose={() => setModalOpen(false)} onSuccess={handleSuccess} />}
      </AnimatePresence>
      <AnimatePresence>
        {showToast && <Toast message="Campaign Launched 🚀" onDone={() => setShowToast(false)} />}
      </AnimatePresence>
    </motion.div>
  );
}
