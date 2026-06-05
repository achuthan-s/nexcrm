import { useEffect } from "react";
import { motion } from "framer-motion";
import { CheckCircle } from "lucide-react";

export default function Toast({ message = "Campaign Launched 🚀", onDone }) {
  useEffect(() => {
    const t = setTimeout(onDone, 3200);
    return () => clearTimeout(t);
  }, [onDone]);

  return (
    <motion.div
      initial={{ x: 120, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      exit={{ x: 120, opacity: 0 }}
      transition={{ type: "spring", damping: 28, stiffness: 300 }}
      className="fixed bottom-6 right-6 z-[9999]"
      style={{ width: 320 }}
    >
      <div
        className="glass overflow-hidden"
        style={{ borderLeft: "2px solid var(--neon-green)", boxShadow: "0 0 20px rgba(0,255,136,0.15)" }}
      >
        <div className="flex items-start gap-3 p-4">
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
            style={{ background: "rgba(0,255,136,0.12)" }}
          >
            <CheckCircle size={15} style={{ color: "var(--neon-green)" }} />
          </div>
          <div>
            <p style={{ fontFamily: '"Geist Mono",monospace', fontSize: 13, color: "var(--text-primary)", fontWeight: 500 }}>
              {message}
            </p>
            <p style={{ fontFamily: '"Geist Mono",monospace', fontSize: 11, color: "var(--text-muted)", marginTop: 2 }}>
              Campaign is live and processing
            </p>
          </div>
        </div>
        {/* Drain bar */}
        <div style={{ height: 2, background: "rgba(255,255,255,0.05)" }}>
          <div
            className="drain-bar h-full"
            style={{ background: "var(--neon-green)", boxShadow: "0 0 6px var(--neon-green)" }}
          />
        </div>
      </div>
    </motion.div>
  );
}
