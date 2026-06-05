import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { TrendingUp, TrendingDown } from "lucide-react";

function useCountUp(target, duration = 1800, start = 0) {
  const [value, setValue] = useState(start);
  useEffect(() => {
    let startTime = null;
    const step = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      // ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(start + (target - start) * eased);
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [target, duration, start]);
  return value;
}

export default function KPICard({ icon: Icon, label, value, format, trend, trendValue, color = "#F59E0B", delay = 0 }) {
  const animatedValue = useCountUp(value, 1800);

  function formatValue(v) {
    if (format === "currency") {
      if (v >= 100000) return `₹${(v / 100000).toFixed(1)}L`;
      return `₹${Math.round(v).toLocaleString("en-IN")}`;
    }
    if (format === "percent") return `${v.toFixed(1)}%`;
    return Math.round(v).toLocaleString("en-IN");
  }

  const isPositive = trend === "up";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: delay * 0.1, duration: 0.5, ease: "easeOut" }}
      className="card-glow p-5 rounded-2xl relative overflow-hidden"
      style={{ background: "#111827", border: "1px solid #1F2937" }}
    >
      {/* Background glow */}
      <div
        className="absolute inset-0 opacity-5 pointer-events-none"
        style={{
          background: `radial-gradient(ellipse at top right, ${color}, transparent 70%)`,
        }}
      />

      {/* Top row */}
      <div className="flex items-start justify-between mb-4">
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
          style={{ background: `${color}18`, border: `1px solid ${color}28` }}
        >
          <Icon size={18} style={{ color }} />
        </div>
        <div
          className={`flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-mono ${
            isPositive ? "bg-success/10 text-success" : "bg-danger/10 text-danger"
          }`}
        >
          {isPositive ? <TrendingUp size={11} /> : <TrendingDown size={11} />}
          {trendValue}
        </div>
      </div>

      {/* Value */}
      <div className="mb-1">
        <span
          className="text-3xl font-display font-bold tracking-tight"
          style={{ color: "#F9FAFB" }}
        >
          {formatValue(animatedValue)}
        </span>
      </div>

      {/* Label */}
      <p className="text-xs font-mono" style={{ color: "#6B7280" }}>
        {label}
      </p>

      {/* Bottom accent line */}
      <div
        className="absolute bottom-0 left-0 right-0 h-0.5"
        style={{
          background: `linear-gradient(90deg, transparent, ${color}50, transparent)`,
        }}
      />
    </motion.div>
  );
}
