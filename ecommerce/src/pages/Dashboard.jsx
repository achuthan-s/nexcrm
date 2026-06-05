import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Users,
  IndianRupee,
  Mail,
  RefreshCw,
  TrendingUp,
  TrendingDown,
  Sparkles,
  ShoppingBag,
  UserPlus,
  Megaphone,
  Star,
  AlertTriangle,
} from "lucide-react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import {
  revenueTrendArea,
  segmentData,
  activityEvents,
  aiInsights,
  topCustomers,
} from "../data/mockData";

// ─── Count-up hook ──────────────────────────────────────────────────────────
function useCountUp(target, duration = 1500) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    let start = null;
    const step = (ts) => {
      if (!start) start = ts;
      const p = Math.min((ts - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setValue(target * eased);
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [target, duration]);
  return value;
}

// ─── Live Clock ─────────────────────────────────────────────────────────────
function LiveClock() {
  const [time, setTime] = useState(new Date());
  useEffect(() => {
    const t = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(t);
  }, []);
  const h = time.getHours().toString().padStart(2, "0");
  const m = time.getMinutes().toString().padStart(2, "0");
  const s = time.getSeconds().toString().padStart(2, "0");
  const date = time.toLocaleDateString("en-IN", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
  });
  return (
    <div className="glass px-5 py-3 flex items-center gap-4">
      <div>
        <span
          style={{
            fontFamily: '"Bebas Neue", monospace',
            fontSize: 28,
            color: "var(--neon-cyan)",
            letterSpacing: "0.05em",
            filter: "drop-shadow(0 0 8px rgba(0,245,255,0.5))",
          }}
        >
          {h}:{m}:{s}
        </span>
        <p
          style={{
            fontFamily: '"Geist Mono", monospace',
            fontSize: 11,
            color: "var(--text-muted)",
            marginTop: 1,
          }}
        >
          {date}
        </p>
      </div>
      <div
        className="flex items-center gap-1.5 pl-4"
        style={{ borderLeft: "1px solid rgba(255,255,255,0.08)" }}
      >
        <div
          className="pulse-dot w-2 h-2 rounded-full"
          style={{
            background: "var(--neon-green)",
            color: "var(--neon-green)",
          }}
        />
        <span
          style={{
            fontFamily: '"Geist Mono", monospace',
            fontSize: 10,
            color: "var(--neon-green)",
            letterSpacing: "0.15em",
          }}
        >
          LIVE DATA
        </span>
      </div>
    </div>
  );
}

// ─── KPI Card ───────────────────────────────────────────────────────────────
function KPICard({
  icon: Icon,
  label,
  target,
  format,
  trend,
  trendValue,
  color,
  delay,
}) {
  const raw = useCountUp(target);

  function fmt(v) {
    if (format === "currency") {
      if (v >= 100000) return `₹${(v / 100000).toFixed(1)}L`;
      return `₹${Math.round(v).toLocaleString("en-IN")}`;
    }
    if (format === "percent") return `${v.toFixed(1)}%`;
    return Math.round(v).toLocaleString("en-IN");
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.5 }}
      whileHover={{ y: -6, scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className="glass hoverable relative overflow-hidden p-5"
      style={{ cursor: "pointer" }}
    >
      {/* Background tint */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: `radial-gradient(ellipse at top right, ${color}10, transparent 70%)`,
          pointerEvents: "none",
        }}
      />

      <div className="flex items-start justify-between mb-4">
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center"
          style={{ background: `${color}15`, border: `1px solid ${color}25` }}
        >
          <Icon
            size={17}
            style={{ color, filter: `drop-shadow(0 0 6px ${color})` }}
          />
        </div>
        <div
          className="flex items-center gap-1 px-2 py-0.5 rounded-full text-xs"
          style={{
            background:
              trend === "up" ? "rgba(0,255,136,0.1)" : "rgba(255,51,102,0.1)",
            color: trend === "up" ? "var(--neon-green)" : "var(--neon-red)",
            fontFamily: '"Geist Mono", monospace',
            fontSize: 10,
          }}
        >
          {trend === "up" ? (
            <TrendingUp size={10} />
          ) : (
            <TrendingDown size={10} />
          )}
          {trendValue}
        </div>
      </div>

      <div
        style={{
          fontFamily: '"Bebas Neue", monospace',
          fontSize: 44,
          color,
          letterSpacing: "-0.02em",
          lineHeight: 1,
          filter: `drop-shadow(0 0 10px ${color}80)`,
        }}
      >
        {fmt(raw)}
      </div>
      <p
        style={{
          fontFamily: '"Geist Mono", monospace',
          fontSize: 11,
          color: "var(--text-muted)",
          marginTop: 6,
          letterSpacing: "0.08em",
          textTransform: "uppercase",
        }}
      >
        {label}
      </p>

      {/* Bottom accent */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: 1,
          background: `linear-gradient(90deg, transparent, ${color}50, transparent)`,
        }}
      />
    </motion.div>
  );
}

// ─── AI Insight Banner ───────────────────────────────────────────────────────
function AIInsightBanner() {
  const [idx, setIdx] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [isTyping, setIsTyping] = useState(true);
  const timeoutRef = useRef(null);
  const charRef = useRef(0);

  useEffect(() => {
    charRef.current = 0;
    setDisplayed("");
    setIsTyping(true);
    const type = () => {
      const target = aiInsights[idx];
      if (charRef.current <= target.length) {
        setDisplayed(target.slice(0, charRef.current));
        charRef.current++;
        timeoutRef.current = setTimeout(type, 32);
      } else {
        setIsTyping(false);
        timeoutRef.current = setTimeout(
          () => setIdx((i) => (i + 1) % aiInsights.length),
          6000,
        );
      }
    };
    timeoutRef.current = setTimeout(type, 400);
    return () => clearTimeout(timeoutRef.current);
  }, [idx]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 }}
      className="glass relative flex items-center gap-5 px-6 py-4"
      style={{
        borderLeft: "3px solid var(--neon-cyan)",
        boxShadow: "-3px 0 16px rgba(0,245,255,0.2)",
      }}
    >
      <div className="flex items-center gap-2.5 flex-shrink-0">
        <Sparkles
          size={18}
          style={{
            color: "var(--neon-cyan)",
            filter: "drop-shadow(0 0 6px var(--neon-cyan))",
          }}
        />
        <span
          style={{
            fontFamily: '"Geist Mono", monospace',
            fontSize: 10,
            color: "var(--neon-cyan)",
            letterSpacing: "0.15em",
          }}
        >
          AI INSIGHT
        </span>
      </div>
      <div
        style={{
          width: 1,
          height: 24,
          background: "rgba(255,255,255,0.1)",
          flexShrink: 0,
        }}
      />
      <div
        style={{
          flex: 1,
          fontFamily: '"Bebas Neue", monospace',
          fontSize: 22,
          color: "var(--text-primary)",
          letterSpacing: "0.02em",
        }}
      >
        {displayed}
        {isTyping && <span className="tw-cursor" />}
      </div>
      <div
        className="glass px-3 py-1.5 flex-shrink-0"
        style={{ borderRadius: 8, border: "1px solid rgba(255,255,255,0.08)" }}
      >
        <span
          style={{
            fontFamily: '"Geist Mono", monospace',
            fontSize: 9,
            color: "var(--text-dim)",
            letterSpacing: "0.12em",
          }}
        >
          MADE BY ME
        </span>
      </div>
    </motion.div>
  );
}

// ─── Activity event icons ────────────────────────────────────────────────────
const ACT_ICONS = {
  shopping: { Icon: ShoppingBag, color: "#FFB800" },
  user: { Icon: UserPlus, color: "#00FF88" },
  megaphone: { Icon: Megaphone, color: "#00F5FF" },
  star: { Icon: Star, color: "#FFB800" },
  alert: { Icon: AlertTriangle, color: "#FF3366" },
};

// ─── Activity Feed ───────────────────────────────────────────────────────────
function ActivityFeed() {
  const [events, setEvents] = useState(activityEvents.slice(0, 5));
  const counterRef = useRef(5);

  useEffect(() => {
    const iv = setInterval(() => {
      const next = activityEvents[counterRef.current % activityEvents.length];
      setEvents((prev) => [
        { ...next, id: Date.now(), time: "just now" },
        ...prev.slice(0, 4),
      ]);
      counterRef.current++;
    }, 4000);
    return () => clearInterval(iv);
  }, []);

  return (
    <div className="glass flex flex-col h-full">
      <div
        className="px-5 py-4 flex items-center justify-between flex-shrink-0"
        style={{ borderBottom: "1px solid rgba(255,255,255,0.05)" }}
      >
        <div className="flex items-center gap-2.5">
          <div
            className="pulse-dot w-2 h-2 rounded-full"
            style={{
              background: "var(--neon-green)",
              color: "var(--neon-green)",
            }}
          />
          <span
            style={{
              fontFamily: '"Geist Mono", monospace',
              fontSize: 11,
              color: "var(--text-primary)",
              letterSpacing: "0.1em",
            }}
          >
            LIVE ACTIVITY
          </span>
        </div>
        <span
          style={{
            fontFamily: '"Geist Mono", monospace',
            fontSize: 10,
            color: "var(--neon-green)",
          }}
        >
          AUTO-UPDATING
        </span>
      </div>
      <div className="flex-1 overflow-y-auto p-4 space-y-2">
        <AnimatePresence initial={false}>
          {events.map((ev) => {
            const { Icon, color } = ACT_ICONS[ev.icon] || ACT_ICONS.alert;
            return (
              <motion.div
                key={ev.id}
                initial={{ x: -20, opacity: 0, height: 0 }}
                animate={{ x: 0, opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3 }}
                className="flex items-start gap-3"
              >
                {/* Cyan left line + icon */}
                <div className="flex flex-col items-center gap-0 flex-shrink-0 pt-1">
                  <div
                    className="w-6 h-6 rounded-lg flex items-center justify-center"
                    style={{ background: `${color}15` }}
                  >
                    <Icon
                      size={11}
                      style={{ color, filter: `drop-shadow(0 0 4px ${color})` }}
                    />
                  </div>
                </div>
                <div
                  className="flex-1 min-w-0 py-1 pl-1"
                  style={{ borderLeft: `1px solid ${color}30` }}
                >
                  <p
                    style={{
                      fontFamily: '"Geist Mono", monospace',
                      fontSize: 11,
                      color: "var(--text-primary)",
                      lineHeight: 1.5,
                    }}
                  >
                    {ev.text}
                  </p>
                  <p
                    style={{
                      fontFamily: '"Geist Mono", monospace',
                      fontSize: 10,
                      color: "var(--text-dim)",
                      marginTop: 2,
                    }}
                  >
                    {ev.time}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </div>
  );
}

// ─── Top Customers Leaderboard ───────────────────────────────────────────────
function TopCustomers() {
  const maxLTV = topCustomers[0].lifetimeValue;

  function getInitials(name) {
    return name
      .split(" ")
      .map((w) => w[0])
      .join("")
      .slice(0, 2)
      .toUpperCase();
  }

  const rankColors = ["#FFB800", "#E8F4FD", "#CD7F32", "#9CA3AF", "#9CA3AF"];

  return (
    <div className="glass flex flex-col h-full">
      <div
        className="px-5 py-4 flex-shrink-0"
        style={{ borderBottom: "1px solid rgba(255,255,255,0.05)" }}
      >
        <span
          style={{
            fontFamily: '"Geist Mono", monospace',
            fontSize: 11,
            color: "var(--text-primary)",
            letterSpacing: "0.1em",
          }}
        >
          TOP PERFORMERS
        </span>
      </div>
      <div className="flex-1 p-4 space-y-3">
        {topCustomers.map((c, i) => (
          <motion.div
            key={c.rank}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.1 }}
            whileHover={{ x: 4, background: "var(--glass-hover)" }}
            className="flex items-center gap-3 px-3 py-2.5 rounded-xl"
            style={{
              background: i === 0 ? "rgba(255,184,0,0.05)" : "transparent",
              border: `1px solid ${i === 0 ? "rgba(255,184,0,0.15)" : "transparent"}`,
              transition: "all 0.15s ease",
              cursor: "pointer",
            }}
          >
            {/* Rank */}
            <span
              style={{
                fontFamily: '"Bebas Neue", monospace',
                fontSize: 22,
                color: rankColors[i],
                filter:
                  i === 0 ? "drop-shadow(0 0 6px rgba(255,184,0,0.5))" : "none",
                width: 24,
                textAlign: "center",
                flexShrink: 0,
                lineHeight: 1,
              }}
            >
              {c.rank}
            </span>
            {/* Avatar */}
            <div
              className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0"
              style={{
                background:
                  i === 0 ? "rgba(255,184,0,0.15)" : "rgba(0,245,255,0.08)",
                border: `1.5px solid ${i === 0 ? "rgba(255,184,0,0.4)" : "rgba(0,245,255,0.2)"}`,
                fontFamily: '"Bebas Neue", monospace',
                fontSize: 12,
                color: i === 0 ? "#FFB800" : "var(--neon-cyan)",
              }}
            >
              {getInitials(c.name)}
            </div>
            {/* Name */}
            <div className="flex-1 min-w-0">
              <p
                style={{
                  fontFamily: '"Geist Mono", monospace',
                  fontSize: 11,
                  color: "var(--text-primary)",
                  fontWeight: 500,
                  whiteSpace: "nowrap",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                }}
              >
                {c.name}
              </p>
              <p
                style={{
                  fontFamily: '"Geist Mono", monospace',
                  fontSize: 10,
                  color: "var(--text-dim)",
                }}
              >
                {c.city}
              </p>
              {/* Bar */}
              <div
                className="mt-1.5 h-0.5 rounded-full"
                style={{ background: "rgba(255,255,255,0.06)" }}
              >
                <div
                  className="h-full rounded-full"
                  style={{
                    width: `${(c.lifetimeValue / maxLTV) * 100}%`,
                    background:
                      i === 0 ? "var(--neon-amber)" : "var(--neon-cyan)",
                    boxShadow: `0 0 4px ${i === 0 ? "var(--neon-amber)" : "var(--neon-cyan)"}`,
                    transition: "width 1.2s ease",
                  }}
                />
              </div>
            </div>
            {/* LTV */}
            <span
              style={{
                fontFamily: '"Geist Mono", monospace',
                fontSize: 12,
                color: i === 0 ? "var(--neon-amber)" : "var(--text-primary)",
                flexShrink: 0,
                fontWeight: 600,
              }}
            >
              ₹{(c.lifetimeValue / 1000).toFixed(0)}K
            </span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

// ─── Custom chart tooltip ────────────────────────────────────────────────────
const ChartTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div
      className="glass px-3 py-2.5"
      style={{ borderColor: "rgba(0,245,255,0.2)" }}
    >
      <p
        style={{
          fontFamily: '"Geist Mono", monospace',
          fontSize: 10,
          color: "var(--text-muted)",
          marginBottom: 4,
        }}
      >
        {label}
      </p>
      <p
        style={{
          fontFamily: '"Bebas Neue", monospace',
          fontSize: 20,
          color: "var(--neon-cyan)",
        }}
      >
        ₹{payload[0].value}L
      </p>
    </div>
  );
};

// ─── Donut center ────────────────────────────────────────────────────────────
const DONUT_COLORS = {
  VIP: "#FFB800",
  Regular: "#00F5FF",
  "At-Risk": "#FF3366",
  New: "#00FF88",
};

const pageVariants = {
  initial: { opacity: 0, x: 20 },
  in: { opacity: 1, x: 0 },
  out: { opacity: 0, x: -20 },
};
const containerVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};
const sectionVariants = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

// ─── Page ────────────────────────────────────────────────────────────────────
export default function Dashboard() {
  return (
    <motion.div
      variants={pageVariants}
      initial="initial"
      animate="in"
      exit="out"
      transition={{ duration: 0.3 }}
    >
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="space-y-5"
      >
        {/* Hero header */}
        <motion.div
          variants={sectionVariants}
          className="flex items-end justify-between"
        >
          <div>
            <h1
              style={{
                fontFamily: '"Bebas Neue", monospace',
                fontSize: 52,
                color: "#fff",
                letterSpacing: "-0.03em",
                lineHeight: 1,
              }}
            >
              Dashboard
            </h1>
            <p
              style={{
                fontFamily: '"Geist Mono", monospace',
                fontSize: 13,
                color: "var(--text-muted)",
                marginTop: 6,
              }}
            >
              Good morning, Aryan — here's what's happening today
            </p>
          </div>
          <LiveClock />
        </motion.div>

        {/* KPI Cards */}
        <motion.div
          variants={sectionVariants}
          className="grid grid-cols-4 gap-4"
        >
          <KPICard
            icon={Users}
            label="Total Customers"
            target={12847}
            format="number"
            trend="up"
            trendValue="+8.3%"
            color="#00F5FF"
            delay={0}
          />
          <KPICard
            icon={IndianRupee}
            label="Monthly Revenue"
            target={4820000}
            format="currency"
            trend="up"
            trendValue="+18.1%"
            color="#FFB800"
            delay={0.08}
          />
          <KPICard
            icon={Mail}
            label="Campaign Open Rate"
            target={34.7}
            format="percent"
            trend="up"
            trendValue="+2.4%"
            color="#00FF88"
            delay={0.16}
          />
          <KPICard
            icon={RefreshCw}
            label="Repeat Purchase Rate"
            target={61.2}
            format="percent"
            trend="down"
            trendValue="-1.2%"
            color="#00F5FF"
            delay={0.24}
          />
        </motion.div>

        {/* AI Banner */}
        <motion.div variants={sectionVariants}>
          <AIInsightBanner />
        </motion.div>

        {/* Charts row */}
        <motion.div
          variants={sectionVariants}
          className="grid gap-4"
          style={{ gridTemplateColumns: "60fr 40fr" }}
        >
          {/* Area chart */}
          <div className="glass p-5">
            <p
              style={{
                fontFamily: '"Geist Mono", monospace',
                fontSize: 11,
                color: "var(--neon-cyan)",
                letterSpacing: "0.15em",
                marginBottom: 16,
              }}
            >
              REVENUE TREND
            </p>
            <ResponsiveContainer width="100%" height={200}>
              <AreaChart data={revenueTrendArea}>
                <defs>
                  <linearGradient id="cyanGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#00F5FF" stopOpacity={0.25} />
                    <stop offset="95%" stopColor="#00F5FF" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="rgba(255,255,255,0.04)"
                  vertical={false}
                />
                <XAxis
                  dataKey="month"
                  tick={{
                    fill: "rgba(232,244,253,0.4)",
                    fontSize: 11,
                    fontFamily: "Geist Mono",
                  }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  tick={{
                    fill: "rgba(232,244,253,0.4)",
                    fontSize: 11,
                    fontFamily: "Geist Mono",
                  }}
                  axisLine={false}
                  tickLine={false}
                  tickFormatter={(v) => `₹${v}L`}
                />
                <Tooltip content={<ChartTooltip />} />
                <Area
                  type="monotone"
                  dataKey="value"
                  stroke="#00F5FF"
                  strokeWidth={2}
                  fill="url(#cyanGrad)"
                  dot={{ fill: "#00F5FF", r: 4, strokeWidth: 0 }}
                  activeDot={{
                    r: 6,
                    fill: "#00F5FF",
                    stroke: "rgba(0,245,255,0.4)",
                    strokeWidth: 4,
                  }}
                  style={{ filter: "drop-shadow(0 0 6px rgba(0,245,255,0.6))" }}
                  isAnimationActive
                  animationDuration={1200}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          {/* Donut */}
          <div className="glass p-5 flex flex-col">
            <p
              style={{
                fontFamily: '"Geist Mono", monospace',
                fontSize: 11,
                color: "var(--neon-cyan)",
                letterSpacing: "0.15em",
                marginBottom: 12,
              }}
            >
              SEGMENTS
            </p>
            <div style={{ position: "relative", flex: 1 }}>
              <ResponsiveContainer width="100%" height={160}>
                <PieChart>
                  <Pie
                    data={segmentData}
                    cx="50%"
                    cy="50%"
                    innerRadius={52}
                    outerRadius={72}
                    dataKey="value"
                    paddingAngle={3}
                    isAnimationActive
                    animationDuration={1000}
                  >
                    {segmentData.map((seg, i) => {
                      const c = DONUT_COLORS[seg.name] || "#fff";
                      return (
                        <Cell
                          key={i}
                          fill={c}
                          style={{ filter: `drop-shadow(0 0 6px ${c}80)` }}
                        />
                      );
                    })}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
              {/* Center text overlay */}
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  pointerEvents: "none",
                }}
              >
                <span
                  style={{
                    fontFamily: '"Bebas Neue", monospace',
                    fontSize: 26,
                    color: "#fff",
                    lineHeight: 1,
                  }}
                >
                  12,847
                </span>
                <span
                  style={{
                    fontFamily: '"Geist Mono", monospace',
                    fontSize: 9,
                    color: "var(--text-muted)",
                    letterSpacing: "0.12em",
                    marginTop: 3,
                  }}
                >
                  CUSTOMERS
                </span>
              </div>
            </div>
            {/* 2×2 legend */}
            <div className="grid grid-cols-2 gap-2 mt-2">
              {segmentData.map((seg) => {
                const c = DONUT_COLORS[seg.name] || "#fff";
                return (
                  <div key={seg.name} className="flex items-center gap-1.5">
                    <div
                      className="w-2.5 h-2.5 rounded-sm flex-shrink-0"
                      style={{ background: c, boxShadow: `0 0 4px ${c}80` }}
                    />
                    <span
                      style={{
                        fontFamily: '"Geist Mono", monospace',
                        fontSize: 10,
                        color: "var(--text-muted)",
                      }}
                    >
                      {seg.name}
                    </span>
                    <span
                      style={{
                        fontFamily: '"Geist Mono", monospace',
                        fontSize: 10,
                        color: c,
                        marginLeft: "auto",
                      }}
                    >
                      {seg.value}%
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </motion.div>

        {/* Bottom row */}
        <motion.div
          variants={sectionVariants}
          className="grid grid-cols-2 gap-4"
          style={{ height: 320 }}
        >
          <ActivityFeed />
          <TopCustomers />
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
