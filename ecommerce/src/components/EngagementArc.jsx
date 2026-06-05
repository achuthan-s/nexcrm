import { useEffect, useState } from "react";

export default function EngagementArc({ score, size = 120, strokeWidth = 8, small = false }) {
  const [progress, setProgress] = useState(0);

  const r = (size - strokeWidth) / 2;
  const halfCircumference = Math.PI * r;
  const offset = halfCircumference * (1 - progress / 100);
  const svgHeight = size / 2 + strokeWidth;

  useEffect(() => {
    const t = setTimeout(() => setProgress(score), 120);
    return () => clearTimeout(t);
  }, [score]);

  const color = score >= 70 ? "#00FF88" : score >= 40 ? "#FFB800" : "#FF3366";

  return (
    <div style={{ position: "relative", width: size, height: svgHeight + (small ? 18 : 26) }}>
      <svg width={size} height={svgHeight} style={{ overflow: "visible" }}>
        {/* Track */}
        <path
          d={`M ${strokeWidth / 2} ${size / 2} A ${r} ${r} 0 0 0 ${size - strokeWidth / 2} ${size / 2}`}
          fill="none"
          stroke="rgba(255,255,255,0.06)"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
        />
        {/* Progress */}
        <path
          d={`M ${strokeWidth / 2} ${size / 2} A ${r} ${r} 0 0 0 ${size - strokeWidth / 2} ${size / 2}`}
          fill="none"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={halfCircumference}
          strokeDashoffset={offset}
          style={{
            transition: "stroke-dashoffset 1.5s cubic-bezier(0.34, 1.56, 0.64, 1)",
            filter: `drop-shadow(0 0 6px ${color})`,
          }}
        />
      </svg>
      {/* Score label */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: "50%",
          transform: "translateX(-50%)",
          textAlign: "center",
          lineHeight: 1,
        }}
      >
        <div
          style={{
            fontFamily: '"Bebas Neue", monospace',
            fontSize: small ? 18 : 28,
            color,
            filter: `drop-shadow(0 0 4px ${color})`,
          }}
        >
          {score}
        </div>
        {!small && (
          <div style={{ fontFamily: '"Geist Mono", monospace', fontSize: 8, color: "var(--text-dim)", letterSpacing: "0.1em", marginTop: 1 }}>
            SCORE
          </div>
        )}
      </div>
    </div>
  );
}
