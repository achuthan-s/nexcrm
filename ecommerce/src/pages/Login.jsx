import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { Mail, Lock, Eye, EyeOff, ArrowRight, Loader2 } from "lucide-react";
import { useAuth } from "../context/AuthContext";

function Field({ icon: Icon, type = "text", value, onChange, placeholder, trailing }) {
  const [focused, setFocused] = useState(false);
  return (
    <div
      className="flex items-center gap-3 px-4 rounded-xl"
      style={{
        height: 48,
        background: "rgba(255,255,255,0.04)",
        border: `1px solid ${focused ? "rgba(0,245,255,0.45)" : "rgba(255,255,255,0.08)"}`,
        boxShadow: focused ? "0 0 0 1px rgba(0,245,255,0.15), 0 0 18px rgba(0,245,255,0.1)" : "none",
        transition: "border-color 0.2s ease, box-shadow 0.2s ease",
      }}
    >
      <Icon size={16} style={{ color: focused ? "var(--neon-cyan)" : "var(--text-muted)", flexShrink: 0 }} />
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        style={{
          flex: 1,
          background: "transparent",
          border: "none",
          outline: "none",
          color: "var(--text-primary)",
          fontFamily: '"Geist Mono", monospace',
          fontSize: 13,
        }}
      />
      {trailing}
    </div>
  );
}

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || "/";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [remember, setRemember] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) {
      setError("Enter your email and password to continue");
      return;
    }
    setError("");
    setLoading(true);
    // Simulated auth round-trip
    setTimeout(() => {
      login({ email: email.trim() });
      navigate(from, { replace: true });
    }, 700);
  };

  return (
    <div
      className="noise-overlay"
      style={{ position: "relative", minHeight: "100vh", overflow: "hidden", background: "var(--bg-void)" }}
    >
      <div className="orb-1" />
      <div className="orb-2" />
      <div className="orb-3" />

      <div
        style={{ position: "relative", zIndex: 2, minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", padding: 24 }}
      >
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="glass"
          style={{ width: "100%", maxWidth: 400, padding: "40px 36px" }}
        >
          {/* Brand */}
          <div className="flex items-center justify-center gap-2 mb-2">
            <div className="pulse-dot w-2 h-2 rounded-full flex-shrink-0" style={{ background: "var(--neon-cyan)", color: "var(--neon-cyan)" }} />
            <span style={{ fontFamily: '"Bebas Neue", monospace', fontSize: 38, color: "var(--neon-cyan)", letterSpacing: "0.08em", lineHeight: 1 }}>NEX</span>
            <span style={{ fontFamily: '"Geist Mono", monospace', fontSize: 14, color: "var(--text-muted)", letterSpacing: "0.15em" }}>CRM</span>
          </div>
          <p style={{ textAlign: "center", fontFamily: '"Geist Mono", monospace', fontSize: 12, color: "var(--text-muted)", marginBottom: 28 }}>
            Sign in to your workspace
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label style={{ fontFamily: '"Geist Mono", monospace', fontSize: 10, color: "var(--text-dim)", letterSpacing: "0.1em", display: "block", marginBottom: 8 }}>EMAIL</label>
              <Field icon={Mail} type="email" value={email} onChange={setEmail} placeholder="you@company.com" />
            </div>

            <div>
              <label style={{ fontFamily: '"Geist Mono", monospace', fontSize: 10, color: "var(--text-dim)", letterSpacing: "0.1em", display: "block", marginBottom: 8 }}>PASSWORD</label>
              <Field
                icon={Lock}
                type={showPw ? "text" : "password"}
                value={password}
                onChange={setPassword}
                placeholder="••••••••"
                trailing={
                  <button
                    type="button"
                    onClick={() => setShowPw((s) => !s)}
                    style={{ background: "transparent", border: "none", cursor: "pointer", display: "flex", padding: 0 }}
                  >
                    {showPw ? <EyeOff size={15} style={{ color: "var(--text-muted)" }} /> : <Eye size={15} style={{ color: "var(--text-muted)" }} />}
                  </button>
                }
              />
            </div>

            {/* Remember / forgot */}
            <div className="flex items-center justify-between">
              <button
                type="button"
                onClick={() => setRemember((r) => !r)}
                className="flex items-center gap-2"
                style={{ background: "transparent", border: "none", cursor: "pointer", padding: 0 }}
              >
                <div
                  className="flex items-center justify-center"
                  style={{
                    width: 16, height: 16, borderRadius: 4,
                    background: remember ? "var(--neon-cyan)" : "rgba(255,255,255,0.04)",
                    border: `1px solid ${remember ? "var(--neon-cyan)" : "rgba(255,255,255,0.15)"}`,
                    transition: "all 0.15s ease",
                  }}
                >
                  {remember && <span style={{ color: "#000", fontSize: 11, lineHeight: 1, fontWeight: 700 }}>✓</span>}
                </div>
                <span style={{ fontFamily: '"Geist Mono", monospace', fontSize: 11, color: "var(--text-muted)" }}>Remember me</span>
              </button>
              <a href="#" style={{ fontFamily: '"Geist Mono", monospace', fontSize: 11, color: "var(--neon-cyan)", textDecoration: "none" }}>
                Forgot?
              </a>
            </div>

            {error && (
              <motion.p
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                style={{ fontFamily: '"Geist Mono", monospace', fontSize: 11, color: "var(--neon-red)" }}
              >
                {error}
              </motion.p>
            )}

            <motion.button
              type="submit"
              disabled={loading}
              whileHover={loading ? {} : { scale: 1.02, boxShadow: "0 0 22px rgba(0,245,255,0.35)" }}
              whileTap={loading ? {} : { scale: 0.98 }}
              className="w-full flex items-center justify-center gap-2 rounded-xl"
              style={{
                height: 48,
                marginTop: 8,
                background: "var(--neon-cyan)",
                color: "#000",
                fontFamily: '"Geist Mono", monospace',
                fontSize: 13,
                letterSpacing: "0.08em",
                fontWeight: 600,
                border: "none",
                cursor: loading ? "default" : "pointer",
                opacity: loading ? 0.85 : 1,
              }}
            >
              {loading ? (
                <>
                  <Loader2 size={15} className="spin" />
                  SIGNING IN
                </>
              ) : (
                <>
                  SIGN IN
                  <ArrowRight size={15} />
                </>
              )}
            </motion.button>
          </form>

          <p style={{ textAlign: "center", fontFamily: '"Geist Mono", monospace', fontSize: 11, color: "var(--text-muted)", marginTop: 24 }}>
            No account?{" "}
            <a href="#" style={{ color: "var(--neon-cyan)", textDecoration: "none" }}>Request access</a>
          </p>
        </motion.div>
      </div>
    </div>
  );
}
