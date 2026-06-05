import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingBag, UserPlus, Megaphone, Star, AlertTriangle } from "lucide-react";
import { activityEvents } from "../data/mockData";

const iconMap = {
  shopping: { Icon: ShoppingBag, color: "#F59E0B", bg: "rgba(245,158,11,0.12)" },
  user: { Icon: UserPlus, color: "#10B981", bg: "rgba(16,185,129,0.12)" },
  megaphone: { Icon: Megaphone, color: "#3B82F6", bg: "rgba(59,130,246,0.12)" },
  star: { Icon: Star, color: "#FCD34D", bg: "rgba(252,211,77,0.12)" },
  alert: { Icon: AlertTriangle, color: "#EF4444", bg: "rgba(239,68,68,0.12)" },
};

export default function ActivityFeed() {
  const [events, setEvents] = useState(activityEvents.slice(0, 8));
  const [counter, setCounter] = useState(8);

  useEffect(() => {
    const interval = setInterval(() => {
      setCounter((c) => {
        const next = c % activityEvents.length;
        const newEvent = { ...activityEvents[next], id: Date.now(), time: "just now" };
        setEvents((prev) => [newEvent, ...prev.slice(0, 7)]);
        return next + 1;
      });
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div
      className="rounded-2xl overflow-hidden h-full flex flex-col"
      style={{ background: "#111827", border: "1px solid #1F2937" }}
    >
      {/* Header */}
      <div className="px-5 py-4 border-b border-border flex items-center justify-between flex-shrink-0">
        <div>
          <h3 className="text-sm font-display font-semibold text-text-primary">Live Activity</h3>
          <p className="text-xs font-mono mt-0.5" style={{ color: "#6B7280" }}>Real-time updates</p>
        </div>
        <div className="flex items-center gap-2">
          <span
            className="w-2 h-2 rounded-full"
            style={{ background: "#10B981", boxShadow: "0 0 6px #10B981", animation: "pulse 2s infinite" }}
          />
          <span className="text-xs font-mono" style={{ color: "#10B981" }}>LIVE</span>
        </div>
      </div>

      {/* Feed */}
      <div className="flex-1 overflow-y-auto p-3 space-y-1.5">
        <AnimatePresence initial={false}>
          {events.map((event) => {
            const { Icon, color, bg } = iconMap[event.icon] || iconMap.alert;
            return (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, x: -16, height: 0 }}
                animate={{ opacity: 1, x: 0, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3 }}
                className="flex items-start gap-3 p-3 rounded-xl"
                style={{ background: "rgba(31,41,55,0.5)", border: "1px solid rgba(31,41,55,0.8)" }}
              >
                <div
                  className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5"
                  style={{ background: bg }}
                >
                  <Icon size={13} style={{ color }} />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-mono leading-relaxed" style={{ color: "#D1D5DB" }}>{event.text}</p>
                  <p className="text-xs font-mono mt-0.5" style={{ color: "#4B5563" }}>{event.time}</p>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </div>
  );
}
