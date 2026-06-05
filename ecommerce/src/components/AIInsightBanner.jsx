import { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, ChevronRight } from "lucide-react";
import { aiInsights } from "../data/mockData";

export default function AIInsightBanner() {
  const [index, setIndex] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [isTyping, setIsTyping] = useState(true);
  const timeoutRef = useRef(null);
  const charRef = useRef(0);

  useEffect(() => {
    charRef.current = 0;
    setDisplayed("");
    setIsTyping(true);

    const type = () => {
      const target = aiInsights[index];
      if (charRef.current <= target.length) {
        setDisplayed(target.slice(0, charRef.current));
        charRef.current++;
        timeoutRef.current = setTimeout(type, 28);
      } else {
        setIsTyping(false);
        timeoutRef.current = setTimeout(() => {
          setIndex((i) => (i + 1) % aiInsights.length);
        }, 5000);
      }
    };

    timeoutRef.current = setTimeout(type, 300);
    return () => clearTimeout(timeoutRef.current);
  }, [index]);

  return (
    <div
      className="relative flex items-center gap-4 px-5 py-3.5 rounded-2xl overflow-hidden"
      style={{
        background: "linear-gradient(135deg, rgba(245,158,11,0.08) 0%, rgba(245,158,11,0.03) 100%)",
        border: "1px solid rgba(245,158,11,0.2)",
      }}
    >
      {/* Left glow */}
      <div
        className="absolute left-0 top-0 bottom-0 w-1 rounded-l-2xl"
        style={{ background: "linear-gradient(180deg, #F59E0B, #D97706)" }}
      />

      {/* Icon */}
      <div
        className="flex-shrink-0 w-8 h-8 rounded-xl flex items-center justify-center"
        style={{ background: "rgba(245,158,11,0.15)", border: "1px solid rgba(245,158,11,0.25)" }}
      >
        <Sparkles size={14} style={{ color: "#F59E0B" }} />
      </div>

      {/* Label */}
      <div className="flex-shrink-0">
        <span className="text-xs font-mono font-medium uppercase tracking-widest" style={{ color: "#F59E0B" }}>
          AI Insight
        </span>
      </div>

      {/* Divider */}
      <div className="w-px h-5 flex-shrink-0" style={{ background: "rgba(245,158,11,0.2)" }} />

      {/* Text */}
      <p className="text-sm font-mono flex-1" style={{ color: "#D1D5DB" }}>
        {displayed}
        {isTyping && (
          <span className="inline-block w-0.5 h-4 ml-0.5 align-middle bg-amber animate-pulse" />
        )}
      </p>

      {/* Index indicators */}
      <div className="flex items-center gap-1.5 flex-shrink-0">
        {aiInsights.map((_, i) => (
          <button
            key={i}
            onClick={() => setIndex(i)}
            className="w-1.5 h-1.5 rounded-full transition-all duration-300"
            style={{
              background: i === index ? "#F59E0B" : "#374151",
              width: i === index ? "16px" : "6px",
            }}
          />
        ))}
      </div>
    </div>
  );
}
