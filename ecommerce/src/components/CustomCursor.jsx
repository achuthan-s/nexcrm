import { useEffect, useRef } from "react";

export default function CustomCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);

  useEffect(() => {
    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    const move = (e) => {
      dot.style.left = e.clientX + "px";
      dot.style.top = e.clientY + "px";
      ring.style.left = e.clientX + "px";
      ring.style.top = e.clientY + "px";
    };

    const shrink = () => {
      dot.style.transform = "translate(-50%,-50%) scale(0.5)";
      ring.style.transform = "translate(-50%,-50%) scale(1.5)";
      ring.style.borderColor = "rgba(0,245,255,0.9)";
    };
    const grow = () => {
      dot.style.transform = "translate(-50%,-50%) scale(1)";
      ring.style.transform = "translate(-50%,-50%) scale(1)";
      ring.style.borderColor = "rgba(0,245,255,0.6)";
    };

    window.addEventListener("mousemove", move);
    document.querySelectorAll("button, a, input, textarea, select, [role='button']").forEach((el) => {
      el.addEventListener("mouseenter", shrink);
      el.addEventListener("mouseleave", grow);
    });

    return () => {
      window.removeEventListener("mousemove", move);
    };
  }, []);

  return (
    <>
      <div ref={dotRef} className="cursor-dot" style={{ left: "-100px", top: "-100px" }} />
      <div ref={ringRef} className="cursor-ring" style={{ left: "-100px", top: "-100px" }} />
    </>
  );
}
