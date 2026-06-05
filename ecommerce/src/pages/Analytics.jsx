import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  LineChart, Line, Legend, Cell,
} from "recharts";
import { revenueByChannel, segmentPerformance, campaignPerformance, heatmap24h } from "../data/mockData";

const CHANNEL_COLORS = {
  WhatsApp: "#00FF88", Email: "#00F5FF", SMS: "#FFB800", Instagram: "#FF6B9D",
};
const SEG_COLORS = { VIP: "#FFB800", Regular: "#00F5FF", "At-Risk": "#FF3366", New: "#00FF88" };
const COHORT_COLORS = ["#00F5FF", "#FFB800", "#00FF88", "#FF3366"];

const GlassTooltip = ({ active, payload, label, prefix = "" }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="glass px-3 py-2.5" style={{ borderColor: "rgba(0,245,255,0.2)", minWidth: 120 }}>
      <p style={{ fontFamily: '"Geist Mono", monospace', fontSize: 10, color: "var(--text-muted)", marginBottom: 4 }}>{label}</p>
      {payload.map((p) => (
        <p key={p.name} style={{ fontFamily: '"Bebas Neue", monospace', fontSize: 18, color: p.color || p.fill || "var(--neon-cyan)", lineHeight: 1.2 }}>
          {prefix}{typeof p.value === "number" ? p.value.toLocaleString("en-IN") : p.value}
        </p>
      ))}
    </div>
  );
};

// ─── Heatmap ─────────────────────────────────────────────────────────────────
const DAYS = ["MON","TUE","WED","THU","FRI","SAT","SUN"];
const HOURS_LABELS = ["00","03","06","09","12","15","18","21"];

function HeatCell({ value, day, hour, colIdx, rowIdx }) {
  const [hovered, setHovered] = useState(false);
  const [tip, setTip] = useState(null);

  const bg =
    value < 0.1 ? "rgba(255,255,255,0.03)"
    : value < 0.3 ? `rgba(0,245,255,${0.08 + value * 0.3})`
    : value < 0.6 ? `rgba(0,245,255,${0.25 + value * 0.35})`
    : value < 0.85 ? `rgba(0,245,255,${0.5 + value * 0.25})`
    : "#00F5FF";

  const glow = value > 0.85 ? "0 0 8px rgba(0,245,255,0.7)" : value > 0.6 ? "0 0 4px rgba(0,245,255,0.3)" : "none";

  const delay = (colIdx + rowIdx * 24) * 0.004;

  return (
    <div
      className="heat-cell rounded"
      style={{
        background: bg,
        boxShadow: glow,
        cursor: "pointer",
        aspectRatio: "1",
        animationDelay: `${delay}s`,
        transition: "transform 0.15s ease",
        transform: hovered ? "scale(1.35)" : "scale(1)",
        zIndex: hovered ? 10 : 1,
        position: "relative",
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {hovered && (
        <div
          className="glass absolute z-20 whitespace-nowrap pointer-events-none"
          style={{
            bottom: "calc(100% + 6px)",
            left: "50%",
            transform: "translateX(-50%)",
            padding: "4px 8px",
            borderRadius: 6,
            borderColor: "rgba(0,245,255,0.3)",
          }}
        >
          <span style={{ fontFamily: '"Geist Mono", monospace', fontSize: 9, color: "var(--neon-cyan)", whiteSpace: "nowrap" }}>
            {day} {String(hour).padStart(2,"0")}:00 · {Math.round(value * 1000)} active
          </span>
        </div>
      )}
    </div>
  );
}

const pageVariants = { initial: { opacity: 0, x: 20 }, in: { opacity: 1, x: 0 }, out: { opacity: 0, x: -20 } };
const sectionVariants = { hidden: { opacity: 0, y: 30 }, show: { opacity: 1, y: 0, transition: { duration: 0.5 } } };
const containerVariants = { hidden: {}, show: { transition: { staggerChildren: 0.1 } } };

export default function Analytics() {
  const revenueChartData = revenueByChannel.map((r) => ({
    channel: r.channel,
    revenue: r.revenue / 100000,
    fill: CHANNEL_COLORS[r.channel] || "#00F5FF",
  }));

  return (
    <motion.div variants={pageVariants} initial="initial" animate="in" exit="out" transition={{ duration: 0.3 }}>
      <motion.div variants={containerVariants} initial="hidden" animate="show" className="space-y-5">

        {/* Header */}
        <motion.div variants={sectionVariants} className="flex items-end justify-between">
          <div>
            <h1 style={{ fontFamily: '"Bebas Neue", monospace', fontSize: 52, color: "#fff", letterSpacing: "-0.03em", lineHeight: 1 }}>Analytics</h1>
            <p style={{ fontFamily: '"Geist Mono", monospace', fontSize: 13, color: "var(--neon-cyan)", marginTop: 4 }}>
              Performance insights · Last 30 days
            </p>
          </div>
          <div className="flex items-center gap-3">
            <motion.div whileHover={{ scale: 1.02 }} className="glass px-4 py-2 rounded-xl" style={{ cursor: "pointer" }}>
              <span style={{ fontFamily: '"Geist Mono", monospace', fontSize: 11, color: "var(--text-muted)" }}>Nov 1 – Nov 30, 2025</span>
            </motion.div>
            <motion.button
              whileHover={{ scale: 1.04, borderColor: "rgba(0,245,255,0.5)", boxShadow: "0 0 12px rgba(0,245,255,0.2)" }}
              className="px-4 py-2 rounded-xl"
              style={{ background: "transparent", border: "1px solid rgba(0,245,255,0.25)", color: "var(--neon-cyan)", fontFamily: '"Geist Mono", monospace', fontSize: 11, cursor: "pointer" }}
            >
              EXPORT
            </motion.button>
          </div>
        </motion.div>

        {/* Top stat cards */}
        <motion.div variants={sectionVariants} className="grid grid-cols-3 gap-4">
          {[
            { label: "QUARTERLY REVENUE", value: "₹1.42 Cr", sub: "+23% vs last quarter", subColor: "var(--neon-green)", color: "var(--neon-amber)" },
            { label: "BEST CHANNEL", value: "WhatsApp", sub: "68% avg open rate", subColor: "var(--neon-green)", color: "var(--neon-cyan)" },
            { label: "TOP SEGMENT", value: "VIP", sub: "₹18,400 avg order", subColor: "var(--neon-amber)", color: "var(--neon-amber)" },
          ].map(({ label, value, sub, subColor, color }) => (
            <motion.div key={label} whileHover={{ y: -4, scale: 1.01 }} className="glass p-5">
              <p style={{ fontFamily: '"Geist Mono", monospace', fontSize: 10, color: "var(--text-dim)", letterSpacing: "0.15em", marginBottom: 8 }}>{label}</p>
              <p style={{ fontFamily: '"Bebas Neue", monospace', fontSize: 44, color, letterSpacing: "-0.01em", lineHeight: 1, filter: `drop-shadow(0 0 8px ${color}60)` }}>{value}</p>
              <p style={{ fontFamily: '"Geist Mono", monospace', fontSize: 11, color: subColor, marginTop: 6 }}>{sub}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Charts row */}
        <motion.div variants={sectionVariants} className="grid gap-4" style={{ gridTemplateColumns: "55fr 45fr" }}>
          {/* Revenue by channel bar */}
          <div className="glass p-5">
            <p style={{ fontFamily: '"Geist Mono", monospace', fontSize: 11, color: "var(--neon-cyan)", letterSpacing: "0.15em", marginBottom: 16 }}>CHANNEL REVENUE</p>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={revenueChartData} barSize={32}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" vertical={false} />
                <XAxis dataKey="channel" tick={{ fill: "rgba(232,244,253,0.4)", fontSize: 11, fontFamily: "Geist Mono" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: "rgba(232,244,253,0.4)", fontSize: 11, fontFamily: "Geist Mono" }} axisLine={false} tickLine={false} tickFormatter={(v) => `₹${v}L`} />
                <Tooltip content={<GlassTooltip prefix="₹" />} cursor={{ fill: "rgba(255,255,255,0.03)" }} />
                <Bar dataKey="revenue" radius={[4, 4, 0, 0]}>
                  {revenueChartData.map((e, i) => (
                    <Cell key={i} fill={e.fill} style={{ filter: `drop-shadow(0 0 6px ${e.fill}60)` }} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Campaign performance line */}
          <div className="glass p-5">
            <p style={{ fontFamily: '"Geist Mono", monospace', fontSize: 11, color: "var(--neon-cyan)", letterSpacing: "0.15em", marginBottom: 16 }}>CAMPAIGN PERFORMANCE</p>
            <ResponsiveContainer width="100%" height={220}>
              <LineChart data={campaignPerformance}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" vertical={false} />
                <XAxis dataKey="month" tick={{ fill: "rgba(232,244,253,0.4)", fontSize: 11, fontFamily: "Geist Mono" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: "rgba(232,244,253,0.4)", fontSize: 11, fontFamily: "Geist Mono" }} axisLine={false} tickLine={false} tickFormatter={(v) => `${v}%`} />
                <Tooltip contentStyle={{ background: "rgba(5,10,18,0.95)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 8, fontFamily: "Geist Mono", fontSize: 11 }} />
                <Legend wrapperStyle={{ fontSize: 10, fontFamily: "Geist Mono", color: "rgba(232,244,253,0.4)" }} iconType="circle" iconSize={6} />
                {[
                  { key: "openRate", name: "Open Rate", color: "#00F5FF" },
                  { key: "clickRate", name: "Click Rate", color: "#FFB800" },
                  { key: "conversion", name: "Conversion", color: "#00FF88" },
                ].map(({ key, name, color }) => (
                  <Line key={key} type="monotone" dataKey={key} name={name} stroke={color} strokeWidth={2}
                    dot={{ fill: color, r: 3, strokeWidth: 0 }}
                    style={{ filter: `drop-shadow(0 0 4px ${color}80)` }}
                  />
                ))}
              </LineChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* HEATMAP */}
        <motion.div variants={sectionVariants} className="glass p-6">
          <div className="mb-5">
            <h2 style={{ fontFamily: '"Bebas Neue", monospace', fontSize: 28, color: "#fff", letterSpacing: "0.02em" }}>ENGAGEMENT HEATMAP</h2>
            <p style={{ fontFamily: '"Geist Mono", monospace', fontSize: 11, color: "var(--text-muted)", marginTop: 3 }}>Customer activity by day & hour</p>
          </div>

          {/* Hour labels row */}
          <div style={{ display: "flex", marginBottom: 4, paddingLeft: 44 }}>
            {Array.from({ length: 24 }, (_, h) => (
              <div key={h} style={{ flex: 1, textAlign: "center" }}>
                {h % 3 === 0 && (
                  <span style={{ fontFamily: '"Geist Mono", monospace', fontSize: 8, color: "var(--text-dim)" }}>
                    {String(h).padStart(2, "0")}
                  </span>
                )}
              </div>
            ))}
          </div>

          {/* Day rows */}
          <div className="space-y-1">
            {DAYS.map((day, rowIdx) => (
              <div key={day} style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <span style={{ fontFamily: '"Geist Mono", monospace', fontSize: 9, color: "var(--text-dim)", width: 36, textAlign: "right", flexShrink: 0 }}>{day}</span>
                <div style={{ flex: 1, display: "grid", gridTemplateColumns: "repeat(24, 1fr)", gap: 3 }}>
                  {Array.from({ length: 24 }, (_, h) => {
                    const cell = heatmap24h.find((d) => d.day === day && d.hour === h);
                    return (
                      <HeatCell
                        key={h}
                        value={cell?.value || 0}
                        day={day}
                        hour={h}
                        colIdx={h}
                        rowIdx={rowIdx}
                      />
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          {/* Scale legend */}
          <div className="flex items-center gap-2 mt-4 justify-end">
            <span style={{ fontFamily: '"Geist Mono", monospace', fontSize: 9, color: "var(--text-dim)" }}>Low</span>
            {[0.03, 0.15, 0.3, 0.55, 0.8, 1].map((v) => (
              <div
                key={v}
                style={{
                  width: 18, height: 18, borderRadius: 4,
                  background: v < 0.1 ? "rgba(255,255,255,0.03)" : `rgba(0,245,255,${v * 0.9})`,
                  boxShadow: v > 0.7 ? "0 0 6px rgba(0,245,255,0.6)" : "none",
                }}
              />
            ))}
            <span style={{ fontFamily: '"Geist Mono", monospace', fontSize: 9, color: "var(--text-dim)" }}>High</span>
          </div>
        </motion.div>

        {/* Segment Performance Table */}
        <motion.div variants={sectionVariants} className="glass overflow-hidden">
          <div className="px-6 py-4" style={{ borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
            <h2 style={{ fontFamily: '"Bebas Neue", monospace', fontSize: 24, color: "#fff", letterSpacing: "0.02em" }}>SEGMENT PERFORMANCE</h2>
          </div>
          <div className="overflow-x-auto">
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr style={{ borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
                  {["SEGMENT","CUSTOMERS","AVG ORDER","REPEAT RATE","REVENUE","MOM TREND"].map((h) => (
                    <th key={h} style={{ padding: "12px 24px", textAlign: "left", fontFamily: '"Geist Mono", monospace', fontSize: 9, color: "var(--text-dim)", letterSpacing: "0.15em" }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {segmentPerformance.map((seg, i) => {
                  const c = SEG_COLORS[seg.segment] || "#fff";
                  const repeatNum = parseInt(seg.repeatRate);
                  const trends = ["+12%", "+8%", "-4%", "+18%"];
                  const trendColors = ["var(--neon-green)", "var(--neon-green)", "var(--neon-red)", "var(--neon-green)"];
                  return (
                    <motion.tr
                      key={seg.segment}
                      initial={{ opacity: 0, x: -12 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.3 + i * 0.07 }}
                      style={{
                        borderBottom: "1px solid rgba(255,255,255,0.03)",
                        transition: "background 0.15s ease",
                        cursor: "pointer",
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.background = "rgba(255,255,255,0.02)";
                        e.currentTarget.style.borderLeft = `2px solid ${c}`;
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.background = "transparent";
                        e.currentTarget.style.borderLeft = "2px solid transparent";
                      }}
                    >
                      <td style={{ padding: "14px 24px" }}>
                        <span className="px-3 py-1 rounded-full" style={{ background: `${c}15`, color: c, border: `1px solid ${c}30`, fontFamily: '"Geist Mono", monospace', fontSize: 10, letterSpacing: "0.08em", boxShadow: `0 0 6px ${c}20` }}>
                          {seg.segment}
                        </span>
                      </td>
                      <td style={{ padding: "14px 24px", fontFamily: '"Geist Mono", monospace', fontSize: 13, color: "var(--text-primary)" }}>
                        {seg.customers.toLocaleString("en-IN")}
                      </td>
                      <td style={{ padding: "14px 24px", fontFamily: '"Geist Mono", monospace', fontSize: 13, color: "var(--neon-amber)" }}>
                        ₹{seg.avgOrderValue.toLocaleString("en-IN")}
                      </td>
                      <td style={{ padding: "14px 24px" }}>
                        <div className="flex items-center gap-2">
                          <div style={{ width: 72, height: 4, background: "rgba(255,255,255,0.06)", borderRadius: 9999 }}>
                            <motion.div
                              initial={{ width: 0 }}
                              animate={{ width: `${repeatNum}%` }}
                              transition={{ delay: 0.5 + i * 0.1, duration: 0.8, ease: "easeOut" }}
                              style={{ height: "100%", background: `linear-gradient(90deg, var(--neon-cyan), var(--neon-green))`, borderRadius: 9999, boxShadow: "0 0 4px rgba(0,245,255,0.4)" }}
                            />
                          </div>
                          <span style={{ fontFamily: '"Geist Mono", monospace', fontSize: 12, color: c }}>{seg.repeatRate}</span>
                        </div>
                      </td>
                      <td style={{ padding: "14px 24px", fontFamily: '"Geist Mono", monospace', fontSize: 13, color: "var(--text-primary)", fontWeight: 500 }}>
                        ₹{(seg.revenue / 10000000).toFixed(1)}Cr
                      </td>
                      <td style={{ padding: "14px 24px", fontFamily: '"Geist Mono", monospace', fontSize: 12, color: trendColors[i] }}>
                        {trends[i]}
                      </td>
                    </motion.tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </motion.div>

        {/* Cohort chart */}
        <motion.div variants={sectionVariants} className="glass p-5">
          <h2 style={{ fontFamily: '"Bebas Neue", monospace', fontSize: 24, color: "#fff", marginBottom: 4 }}>REPEAT PURCHASE COHORTS</h2>
          <p style={{ fontFamily: '"Geist Mono", monospace', fontSize: 11, color: "var(--text-muted)", marginBottom: 16 }}>Retention rate by acquisition cohort over 5 months</p>
          <ResponsiveContainer width="100%" height={240}>
            <LineChart data={[
              { month: "M1", jan: 100, feb: 88, mar: 74, apr: 61 },
              { month: "M2", jan: 84, feb: 76, mar: 63, apr: 52 },
              { month: "M3", jan: 71, feb: 64, mar: 54, apr: 43 },
              { month: "M4", jan: 62, feb: 57, mar: 47, apr: 37 },
              { month: "M5", jan: 55, feb: 51, mar: 41, apr: 31 },
            ]}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" vertical={false} />
              <XAxis dataKey="month" tick={{ fill: "rgba(232,244,253,0.4)", fontSize: 11, fontFamily: "Geist Mono" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "rgba(232,244,253,0.4)", fontSize: 11, fontFamily: "Geist Mono" }} axisLine={false} tickLine={false} tickFormatter={(v) => `${v}%`} />
              <Tooltip contentStyle={{ background: "rgba(5,10,18,0.95)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 8, fontFamily: "Geist Mono", fontSize: 11 }} />
              <Legend wrapperStyle={{ fontSize: 10, fontFamily: "Geist Mono", color: "rgba(232,244,253,0.4)" }} iconType="circle" iconSize={6} />
              {[
                { key: "jan", name: "Jan '25 Cohort" },
                { key: "feb", name: "Feb '25 Cohort" },
                { key: "mar", name: "Mar '25 Cohort" },
                { key: "apr", name: "Apr '25 Cohort" },
              ].map(({ key, name }, i) => (
                <Line
                  key={key} type="monotone" dataKey={key} name={name}
                  stroke={COHORT_COLORS[i]} strokeWidth={2} strokeDasharray="5 3"
                  dot={{ fill: COHORT_COLORS[i], r: 3, strokeWidth: 0 }}
                  style={{ filter: `drop-shadow(0 0 4px ${COHORT_COLORS[i]}80)` }}
                />
              ))}
            </LineChart>
          </ResponsiveContainer>
        </motion.div>

      </motion.div>
    </motion.div>
  );
}
