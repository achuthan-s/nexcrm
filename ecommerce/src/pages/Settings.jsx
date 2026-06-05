import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  User, Bell, Shield, Palette, Plug, Users,
  MessageCircle, Mail, Phone, Check, ChevronRight,
  Upload, Eye, EyeOff, Save, RefreshCw
} from "lucide-react";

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

// ─── Reusable toggle ─────────────────────────────────────────────────────────
function Toggle({ value, onChange, color = "var(--neon-cyan)" }) {
  return (
    <motion.button
      onClick={() => onChange(!value)}
      whileTap={{ scale: 0.95 }}
      className="relative flex-shrink-0"
      style={{
        width: 44,
        height: 24,
        borderRadius: 12,
        background: value ? color : "rgba(255,255,255,0.08)",
        border: `1px solid ${value ? color : "rgba(255,255,255,0.12)"}`,
        cursor: "pointer",
        transition: "background 0.25s ease, border-color 0.25s ease",
        boxShadow: value ? `0 0 10px ${color}40` : "none",
      }}
    >
      <motion.div
        animate={{ x: value ? 22 : 2 }}
        transition={{ type: "spring", stiffness: 400, damping: 28 }}
        style={{
          position: "absolute",
          top: 2,
          width: 18,
          height: 18,
          borderRadius: 9,
          background: value ? "#000" : "rgba(232,244,253,0.3)",
        }}
      />
    </motion.button>
  );
}

// ─── Section card wrapper ─────────────────────────────────────────────────────
function Section({ title, subtitle, children }) {
  return (
    <div className="glass" style={{ padding: "24px 28px" }}>
      <div style={{ marginBottom: 20, paddingBottom: 16, borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
        <h2 style={{ fontFamily: '"Bebas Neue", monospace', fontSize: 22, color: "#fff", letterSpacing: "0.04em", lineHeight: 1 }}>{title}</h2>
        {subtitle && <p style={{ fontFamily: '"Geist Mono", monospace', fontSize: 11, color: "var(--text-muted)", marginTop: 4 }}>{subtitle}</p>}
      </div>
      <div className="space-y-4">{children}</div>
    </div>
  );
}

// ─── Row with label + control ─────────────────────────────────────────────────
function Row({ label, sub, children }) {
  return (
    <div className="flex items-center justify-between gap-4">
      <div>
        <p style={{ fontFamily: '"Geist Mono", monospace', fontSize: 13, color: "var(--text-primary)" }}>{label}</p>
        {sub && <p style={{ fontFamily: '"Geist Mono", monospace', fontSize: 11, color: "var(--text-muted)", marginTop: 2 }}>{sub}</p>}
      </div>
      <div className="flex-shrink-0">{children}</div>
    </div>
  );
}

// ─── Text input ──────────────────────────────────────────────────────────────
function GlassInput({ value, onChange, placeholder, type = "text" }) {
  const [focused, setFocused] = useState(false);
  return (
    <input
      type={type}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
      style={{
        width: "100%",
        padding: "10px 14px",
        borderRadius: 10,
        background: "rgba(255,255,255,0.04)",
        border: `1px solid ${focused ? "rgba(0,245,255,0.4)" : "rgba(255,255,255,0.08)"}`,
        color: "var(--text-primary)",
        fontFamily: '"Geist Mono", monospace',
        fontSize: 13,
        outline: "none",
        transition: "border-color 0.2s ease",
        boxShadow: focused ? "0 0 0 1px rgba(0,245,255,0.15)" : "none",
      }}
    />
  );
}

// ─── Sidebar nav for settings ──────────────────────────────────────────────
const SECTIONS = [
  { id: "profile", icon: User, label: "Profile" },
  { id: "notifications", icon: Bell, label: "Notifications" },
  { id: "appearance", icon: Palette, label: "Appearance" },
  { id: "security", icon: Shield, label: "Security" },
  { id: "integrations", icon: Plug, label: "Integrations" },
  { id: "team", icon: Users, label: "Team" },
];

const pageVariants = { initial: { opacity: 0, x: 20 }, in: { opacity: 1, x: 0 }, out: { opacity: 0, x: -20 } };
const sectionVariants = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0, transition: { duration: 0.4 } } };

// ─── Save toast ───────────────────────────────────────────────────────────────
function SavedBadge({ show }) {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0, y: 8, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 8, scale: 0.9 }}
          className="flex items-center gap-2 px-3 py-1.5 rounded-xl"
          style={{ background: "rgba(0,255,136,0.12)", border: "1px solid rgba(0,255,136,0.3)" }}
        >
          <Check size={12} style={{ color: "var(--neon-green)" }} />
          <span style={{ fontFamily: '"Geist Mono", monospace', fontSize: 11, color: "var(--neon-green)" }}>SAVED</span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default function Settings() {
  const [active, setActive] = useState("profile");
  const [saved, setSaved] = useState(false);

  // Profile state
  const [profile, setProfile] = useState({ name: "Aryan Shah", email: "aryan@nexcrm.in", phone: "+91 98765 43210", role: "Administrator", bio: "Growth & retention strategist at NexBrand" });

  // Notification toggles
  const [notifs, setNotifs] = useState({
    campaignAlerts: true, revenueAlerts: true, customerMilestones: true,
    weeklyDigest: true, atRiskAlerts: true, segmentShifts: false,
    emailDigest: false, smsAlerts: false,
  });

  // Appearance
  const [appearance, setAppearance] = useState({ theme: "obsidian", accentColor: "cyan", density: "comfortable", animations: true });

  // Security
  const [security, setSecurity] = useState({ twoFA: true, sessionTimeout: "4h", apiAccess: false });
  const [showKey, setShowKey] = useState(false);

  // Integrations
  const [integrations, setIntegrations] = useState({
    whatsapp: true, email: true, sms: false, instagram: true,
  });

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  const THEMES = [
    { id: "obsidian", label: "Obsidian Glass", color: "#020408" },
    { id: "midnight", label: "Midnight Blue", color: "#030B1A" },
    { id: "carbon", label: "Carbon Dark", color: "#0D0D0D" },
  ];

  const ACCENT_COLORS = [
    { id: "cyan", color: "#00F5FF", label: "Cyan" },
    { id: "amber", color: "#FFB800", label: "Amber" },
    { id: "green", color: "#00FF88", label: "Neon Green" },
    { id: "purple", color: "#A78BFA", label: "Violet" },
  ];

  const INTEG_CONFIG = {
    whatsapp: { Icon: MessageCircle, color: "#00D964", name: "WhatsApp Business", desc: "Send campaigns via WhatsApp API" },
    email: { Icon: Mail, color: "#3B82F6", name: "Email (SMTP)", desc: "Transactional & campaign emails" },
    sms: { Icon: Phone, color: "#FFB800", name: "SMS Gateway", desc: "Bulk SMS via Twilio or MSG91" },
    instagram: { Icon: InstagramIcon, color: "#EC4899", name: "Instagram Ads", desc: "Sync audience & track conversions" },
  };

  return (
    <motion.div variants={pageVariants} initial="initial" animate="in" exit="out" transition={{ duration: 0.3 }}>
      <div className="space-y-5">
        {/* Header */}
        <div className="flex items-end justify-between">
          <div>
            <h1 style={{ fontFamily: '"Bebas Neue", monospace', fontSize: 52, color: "#fff", letterSpacing: "-0.03em", lineHeight: 1 }}>Settings</h1>
            <p style={{ fontFamily: '"Geist Mono", monospace', fontSize: 13, color: "var(--text-muted)", marginTop: 4 }}>
              Manage your account, preferences & integrations
            </p>
          </div>
          <div className="flex items-center gap-3">
            <SavedBadge show={saved} />
            <motion.button
              whileHover={{ scale: 1.04, boxShadow: "0 0 20px rgba(0,245,255,0.3)" }}
              whileTap={{ scale: 0.96 }}
              onClick={handleSave}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl"
              style={{ background: "var(--neon-cyan)", color: "#000", fontFamily: '"Geist Mono", monospace', fontSize: 12, letterSpacing: "0.08em", cursor: "pointer", border: "none", fontWeight: 600 }}
            >
              <Save size={13} />
              SAVE CHANGES
            </motion.button>
          </div>
        </div>

        {/* Body */}
        <div className="flex gap-5" style={{ alignItems: "flex-start" }}>
          {/* Left nav */}
          <div className="glass flex-shrink-0" style={{ width: 200, padding: "12px 8px" }}>
            {SECTIONS.map(({ id, icon: Icon, label }) => {
              const isActive = active === id;
              return (
                <motion.button
                  key={id}
                  whileHover={{ x: 4 }}
                  onClick={() => setActive(id)}
                  className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl mb-0.5"
                  style={{
                    background: isActive ? "rgba(0,245,255,0.08)" : "transparent",
                    borderLeft: `2px solid ${isActive ? "var(--neon-cyan)" : "transparent"}`,
                    boxShadow: isActive ? "-2px 0 8px rgba(0,245,255,0.2)" : "none",
                    cursor: "pointer",
                    border: "none",
                    borderLeft: `2px solid ${isActive ? "var(--neon-cyan)" : "transparent"}`,
                    transition: "all 0.15s ease",
                    textAlign: "left",
                  }}
                >
                  <Icon size={15} style={{ color: isActive ? "var(--neon-cyan)" : "var(--text-muted)", flexShrink: 0 }} />
                  <span style={{ fontFamily: '"Geist Mono", monospace', fontSize: 12, color: isActive ? "var(--text-primary)" : "var(--text-muted)" }}>{label}</span>
                  {isActive && <ChevronRight size={12} style={{ color: "var(--neon-cyan)", marginLeft: "auto" }} />}
                </motion.button>
              );
            })}
          </div>

          {/* Content */}
          <div className="flex-1 space-y-4">
            <AnimatePresence mode="wait">
              {active === "profile" && (
                <motion.div key="profile" variants={sectionVariants} initial="hidden" animate="show" exit="hidden" className="space-y-4">
                  <Section title="PROFILE INFORMATION" subtitle="Update your personal details and public profile">
                    {/* Avatar */}
                    <div className="flex items-center gap-5 pb-4" style={{ borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
                      <div style={{ position: "relative" }}>
                        <div
                          className="w-20 h-20 rounded-2xl flex items-center justify-center"
                          style={{ background: "rgba(0,245,255,0.1)", border: "2px solid var(--neon-cyan)", boxShadow: "0 0 20px rgba(0,245,255,0.25)", fontFamily: '"Bebas Neue", monospace', fontSize: 28, color: "var(--neon-cyan)", letterSpacing: "0.04em" }}
                        >
                          AS
                        </div>
                      </div>
                      <div>
                        <p style={{ fontFamily: '"Geist Mono", monospace', fontSize: 13, color: "var(--text-primary)" }}>Aryan Shah</p>
                        <p style={{ fontFamily: '"Geist Mono", monospace', fontSize: 11, color: "var(--text-muted)", marginTop: 2 }}>Administrator · NexBrand</p>
                        <motion.button
                          whileHover={{ scale: 1.03 }}
                          whileTap={{ scale: 0.97 }}
                          className="flex items-center gap-2 mt-3 px-3 py-1.5 rounded-lg"
                          style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.1)", color: "var(--text-muted)", fontFamily: '"Geist Mono", monospace', fontSize: 11, cursor: "pointer" }}
                        >
                          <Upload size={11} />
                          Change Avatar
                        </motion.button>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label style={{ fontFamily: '"Geist Mono", monospace', fontSize: 10, color: "var(--text-dim)", letterSpacing: "0.1em", display: "block", marginBottom: 6 }}>FULL NAME</label>
                        <GlassInput value={profile.name} onChange={(v) => setProfile((p) => ({ ...p, name: v }))} placeholder="Full name" />
                      </div>
                      <div>
                        <label style={{ fontFamily: '"Geist Mono", monospace', fontSize: 10, color: "var(--text-dim)", letterSpacing: "0.1em", display: "block", marginBottom: 6 }}>EMAIL</label>
                        <GlassInput value={profile.email} onChange={(v) => setProfile((p) => ({ ...p, email: v }))} placeholder="Email address" />
                      </div>
                      <div>
                        <label style={{ fontFamily: '"Geist Mono", monospace', fontSize: 10, color: "var(--text-dim)", letterSpacing: "0.1em", display: "block", marginBottom: 6 }}>PHONE</label>
                        <GlassInput value={profile.phone} onChange={(v) => setProfile((p) => ({ ...p, phone: v }))} placeholder="+91 00000 00000" />
                      </div>
                      <div>
                        <label style={{ fontFamily: '"Geist Mono", monospace', fontSize: 10, color: "var(--text-dim)", letterSpacing: "0.1em", display: "block", marginBottom: 6 }}>ROLE</label>
                        <GlassInput value={profile.role} onChange={(v) => setProfile((p) => ({ ...p, role: v }))} placeholder="Role" />
                      </div>
                    </div>
                    <div>
                      <label style={{ fontFamily: '"Geist Mono", monospace', fontSize: 10, color: "var(--text-dim)", letterSpacing: "0.1em", display: "block", marginBottom: 6 }}>BIO</label>
                      <GlassInput value={profile.bio} onChange={(v) => setProfile((p) => ({ ...p, bio: v }))} placeholder="Short bio" />
                    </div>
                  </Section>
                </motion.div>
              )}

              {active === "notifications" && (
                <motion.div key="notifs" variants={sectionVariants} initial="hidden" animate="show" exit="hidden" className="space-y-4">
                  <Section title="IN-APP ALERTS" subtitle="Control which events trigger notifications inside NexCRM">
                    {[
                      { key: "campaignAlerts", label: "Campaign Alerts", sub: "When campaigns are sent, opened or hit milestones" },
                      { key: "revenueAlerts", label: "Revenue Milestones", sub: "Monthly & quarterly revenue threshold alerts" },
                      { key: "customerMilestones", label: "Customer Milestones", sub: "VIP upgrades, lifetime value crossings" },
                      { key: "atRiskAlerts", label: "At-Risk Alerts", sub: "When segment grows beyond 5% threshold" },
                      { key: "segmentShifts", label: "Segment Shifts", sub: "Customers moving between segments" },
                    ].map(({ key, label, sub }) => (
                      <Row key={key} label={label} sub={sub}>
                        <Toggle value={notifs[key]} onChange={(v) => setNotifs((n) => ({ ...n, [key]: v }))} />
                      </Row>
                    ))}
                  </Section>

                  <Section title="DELIVERY CHANNELS" subtitle="How you receive notifications outside the app">
                    {[
                      { key: "weeklyDigest", label: "Weekly Digest Email", sub: "Summary every Monday at 9 AM IST", color: "#3B82F6" },
                      { key: "emailDigest", label: "Real-time Email Alerts", sub: "Instant email on critical events", color: "#3B82F6" },
                      { key: "smsAlerts", label: "SMS Critical Alerts", sub: "SMS for revenue & security events only", color: "#FFB800" },
                    ].map(({ key, label, sub, color }) => (
                      <Row key={key} label={label} sub={sub}>
                        <Toggle value={notifs[key]} onChange={(v) => setNotifs((n) => ({ ...n, [key]: v }))} color={color} />
                      </Row>
                    ))}
                  </Section>
                </motion.div>
              )}

              {active === "appearance" && (
                <motion.div key="appearance" variants={sectionVariants} initial="hidden" animate="show" exit="hidden" className="space-y-4">
                  <Section title="THEME" subtitle="Choose your dashboard visual style">
                    <div className="grid grid-cols-3 gap-3">
                      {THEMES.map((t) => (
                        <motion.button
                          key={t.id}
                          whileHover={{ scale: 1.03 }}
                          whileTap={{ scale: 0.97 }}
                          onClick={() => setAppearance((a) => ({ ...a, theme: t.id }))}
                          className="p-4 rounded-xl text-left"
                          style={{
                            background: t.color,
                            border: `1px solid ${appearance.theme === t.id ? "var(--neon-cyan)" : "rgba(255,255,255,0.08)"}`,
                            boxShadow: appearance.theme === t.id ? "0 0 14px rgba(0,245,255,0.25)" : "none",
                            cursor: "pointer",
                            transition: "all 0.15s ease",
                          }}
                        >
                          <div className="flex items-center justify-between mb-3">
                            <div className="flex gap-1">
                              {["#00F5FF","#FFB800","#00FF88"].map((c) => (
                                <div key={c} style={{ width: 8, height: 8, borderRadius: 2, background: c }} />
                              ))}
                            </div>
                            {appearance.theme === t.id && <Check size={12} style={{ color: "var(--neon-cyan)" }} />}
                          </div>
                          <p style={{ fontFamily: '"Geist Mono", monospace', fontSize: 11, color: "var(--text-primary)" }}>{t.label}</p>
                        </motion.button>
                      ))}
                    </div>
                  </Section>

                  <Section title="ACCENT COLOR" subtitle="Primary neon accent used across UI elements">
                    <div className="flex items-center gap-3">
                      {ACCENT_COLORS.map((ac) => (
                        <motion.button
                          key={ac.id}
                          whileHover={{ scale: 1.12 }}
                          whileTap={{ scale: 0.92 }}
                          onClick={() => setAppearance((a) => ({ ...a, accentColor: ac.id }))}
                          title={ac.label}
                          style={{
                            width: 36, height: 36, borderRadius: "50%",
                            background: ac.color,
                            border: `2px solid ${appearance.accentColor === ac.id ? "#fff" : "transparent"}`,
                            boxShadow: `0 0 ${appearance.accentColor === ac.id ? "14px" : "6px"} ${ac.color}80`,
                            cursor: "pointer",
                            transition: "all 0.15s ease",
                          }}
                        />
                      ))}
                    </div>
                  </Section>

                  <Section title="DISPLAY">
                    <Row label="Reduce Animations" sub="Disable motion effects for accessibility or performance">
                      <Toggle value={!appearance.animations} onChange={(v) => setAppearance((a) => ({ ...a, animations: !v }))} />
                    </Row>
                    <Row label="Compact Density" sub="Tighter spacing for more data on screen">
                      <Toggle value={appearance.density === "compact"} onChange={(v) => setAppearance((a) => ({ ...a, density: v ? "compact" : "comfortable" }))} />
                    </Row>
                  </Section>
                </motion.div>
              )}

              {active === "security" && (
                <motion.div key="security" variants={sectionVariants} initial="hidden" animate="show" exit="hidden" className="space-y-4">
                  <Section title="AUTHENTICATION" subtitle="Manage your login security settings">
                    <Row label="Two-Factor Authentication" sub="Require OTP on every login via authenticator app">
                      <Toggle value={security.twoFA} onChange={(v) => setSecurity((s) => ({ ...s, twoFA: v }))} color="var(--neon-green)" />
                    </Row>

                    <Row label="Session Timeout" sub="Auto-logout after period of inactivity">
                      <div className="flex gap-2">
                        {["1h", "4h", "8h", "Never"].map((opt) => (
                          <motion.button
                            key={opt}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => setSecurity((s) => ({ ...s, sessionTimeout: opt }))}
                            className="px-3 py-1.5 rounded-lg"
                            style={{
                              background: security.sessionTimeout === opt ? "rgba(0,245,255,0.1)" : "rgba(255,255,255,0.03)",
                              border: `1px solid ${security.sessionTimeout === opt ? "rgba(0,245,255,0.4)" : "rgba(255,255,255,0.06)"}`,
                              color: security.sessionTimeout === opt ? "var(--neon-cyan)" : "var(--text-muted)",
                              fontFamily: '"Geist Mono", monospace',
                              fontSize: 11,
                              cursor: "pointer",
                              transition: "all 0.15s ease",
                            }}
                          >
                            {opt}
                          </motion.button>
                        ))}
                      </div>
                    </Row>

                    <div className="pt-4" style={{ borderTop: "1px solid rgba(255,255,255,0.05)" }}>
                      <label style={{ fontFamily: '"Geist Mono", monospace', fontSize: 10, color: "var(--text-dim)", letterSpacing: "0.1em", display: "block", marginBottom: 6 }}>CHANGE PASSWORD</label>
                      <div className="grid grid-cols-2 gap-3">
                        <GlassInput type="password" value="" onChange={() => {}} placeholder="Current password" />
                        <GlassInput type="password" value="" onChange={() => {}} placeholder="New password" />
                      </div>
                    </div>
                  </Section>

                  <Section title="API ACCESS" subtitle="Manage API keys for programmatic access">
                    <Row label="Enable API Access" sub="Allow external apps to read CRM data via REST API">
                      <Toggle value={security.apiAccess} onChange={(v) => setSecurity((s) => ({ ...s, apiAccess: v }))} color="var(--neon-amber)" />
                    </Row>
                    {security.apiAccess && (
                      <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }}>
                        <label style={{ fontFamily: '"Geist Mono", monospace', fontSize: 10, color: "var(--text-dim)", letterSpacing: "0.1em", display: "block", marginBottom: 6 }}>API KEY</label>
                        <div className="flex items-center gap-2">
                          <div className="flex-1 px-4 py-2.5 rounded-xl flex items-center gap-3" style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}>
                            <span style={{ fontFamily: '"Geist Mono", monospace', fontSize: 12, color: "var(--neon-cyan)", letterSpacing: "0.06em" }}>
                              {showKey ? "nxcrm_live_sk_a8f3b9c1d2e4f5g6h7i8j9k0" : "nxcrm_live_sk_••••••••••••••••••••••••"}
                            </span>
                          </div>
                          <motion.button whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.92 }} onClick={() => setShowKey((s) => !s)}
                            className="w-10 h-10 rounded-xl flex items-center justify-center"
                            style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", cursor: "pointer" }}
                          >
                            {showKey ? <EyeOff size={14} style={{ color: "var(--text-muted)" }} /> : <Eye size={14} style={{ color: "var(--text-muted)" }} />}
                          </motion.button>
                          <motion.button whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.92 }}
                            className="w-10 h-10 rounded-xl flex items-center justify-center"
                            style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", cursor: "pointer" }}
                          >
                            <RefreshCw size={14} style={{ color: "var(--text-muted)" }} />
                          </motion.button>
                        </div>
                      </motion.div>
                    )}
                  </Section>
                </motion.div>
              )}

              {active === "integrations" && (
                <motion.div key="integrations" variants={sectionVariants} initial="hidden" animate="show" exit="hidden">
                  <Section title="CHANNEL INTEGRATIONS" subtitle="Connect messaging & social platforms to send campaigns">
                    <div className="space-y-3">
                      {Object.entries(INTEG_CONFIG).map(([key, cfg]) => {
                        const CIcon = cfg.Icon;
                        const isOn = integrations[key];
                        return (
                          <motion.div
                            key={key}
                            whileHover={{ x: 2 }}
                            className="flex items-center gap-4 p-4 rounded-xl"
                            style={{
                              background: isOn ? `${cfg.color}06` : "rgba(255,255,255,0.02)",
                              border: `1px solid ${isOn ? `${cfg.color}25` : "rgba(255,255,255,0.06)"}`,
                              transition: "all 0.2s ease",
                            }}
                          >
                            <div
                              className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                              style={{ background: `${cfg.color}15`, border: `1px solid ${cfg.color}30` }}
                            >
                              <CIcon size={18} style={{ color: cfg.color, filter: `drop-shadow(0 0 4px ${cfg.color})` }} />
                            </div>
                            <div className="flex-1 min-w-0">
                              <p style={{ fontFamily: '"Geist Mono", monospace', fontSize: 13, color: "var(--text-primary)", fontWeight: 500 }}>{cfg.name}</p>
                              <p style={{ fontFamily: '"Geist Mono", monospace', fontSize: 11, color: "var(--text-muted)", marginTop: 2 }}>{cfg.desc}</p>
                            </div>
                            <div className="flex items-center gap-3 flex-shrink-0">
                              {isOn && (
                                <span className="px-2.5 py-1 rounded-full" style={{ background: "rgba(0,255,136,0.1)", color: "var(--neon-green)", border: "1px solid rgba(0,255,136,0.2)", fontFamily: '"Geist Mono", monospace', fontSize: 9, letterSpacing: "0.08em" }}>
                                  CONNECTED
                                </span>
                              )}
                              <Toggle
                                value={isOn}
                                onChange={(v) => setIntegrations((i) => ({ ...i, [key]: v }))}
                                color={cfg.color}
                              />
                            </div>
                          </motion.div>
                        );
                      })}
                    </div>
                  </Section>
                </motion.div>
              )}

              {active === "team" && (
                <motion.div key="team" variants={sectionVariants} initial="hidden" animate="show" exit="hidden" className="space-y-4">
                  <Section title="TEAM MEMBERS" subtitle="Manage access and roles for your NexCRM workspace">
                    {[
                      { name: "Aryan Shah", email: "aryan@nexcrm.in", role: "Administrator", status: "active", you: true },
                      { name: "Priya Mehta", email: "priya@nexcrm.in", role: "Campaign Manager", status: "active" },
                      { name: "Rohan Gupta", email: "rohan@nexcrm.in", role: "Analyst", status: "active" },
                      { name: "Sneha Patel", email: "sneha@nexcrm.in", role: "Campaign Manager", status: "invited" },
                    ].map((member, i) => {
                      const colors = ["#00F5FF", "#FFB800", "#00FF88", "#A78BFA"];
                      const c = colors[i];
                      return (
                        <motion.div
                          key={member.email}
                          initial={{ opacity: 0, x: -12 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: i * 0.07 }}
                          className="flex items-center gap-4"
                        >
                          <div className="w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0"
                            style={{ background: `${c}15`, border: `1.5px solid ${c}40`, fontFamily: '"Bebas Neue", monospace', fontSize: 14, color: c }}
                          >
                            {member.name.split(" ").map((w) => w[0]).join("").slice(0, 2)}
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2">
                              <p style={{ fontFamily: '"Geist Mono", monospace', fontSize: 12, color: "var(--text-primary)", fontWeight: 500 }}>{member.name}</p>
                              {member.you && <span style={{ fontFamily: '"Geist Mono", monospace', fontSize: 9, color: "var(--neon-cyan)", background: "rgba(0,245,255,0.1)", padding: "1px 6px", borderRadius: 4 }}>YOU</span>}
                            </div>
                            <p style={{ fontFamily: '"Geist Mono", monospace', fontSize: 11, color: "var(--text-muted)" }}>{member.email}</p>
                          </div>
                          <div className="flex items-center gap-3 flex-shrink-0">
                            <span style={{ fontFamily: '"Geist Mono", monospace', fontSize: 11, color: "var(--text-muted)" }}>{member.role}</span>
                            <span
                              className="px-2 py-0.5 rounded-full"
                              style={{
                                fontFamily: '"Geist Mono", monospace',
                                fontSize: 9,
                                letterSpacing: "0.08em",
                                background: member.status === "active" ? "rgba(0,255,136,0.1)" : "rgba(255,184,0,0.1)",
                                color: member.status === "active" ? "var(--neon-green)" : "var(--neon-amber)",
                                border: `1px solid ${member.status === "active" ? "rgba(0,255,136,0.2)" : "rgba(255,184,0,0.2)"}`,
                              }}
                            >
                              {member.status === "active" ? "ACTIVE" : "INVITED"}
                            </span>
                          </div>
                        </motion.div>
                      );
                    })}
                  </Section>

                  <Section title="INVITE MEMBER" subtitle="Add a new team member to this workspace">
                    <div className="flex gap-3">
                      <div className="flex-1">
                        <GlassInput value="" onChange={() => {}} placeholder="colleague@company.com" />
                      </div>
                      <select
                        className="px-3 py-2 rounded-xl"
                        style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", color: "var(--text-muted)", fontFamily: '"Geist Mono", monospace', fontSize: 12 }}
                      >
                        <option>Analyst</option>
                        <option>Campaign Manager</option>
                        <option>Administrator</option>
                      </select>
                      <motion.button
                        whileHover={{ scale: 1.04 }}
                        whileTap={{ scale: 0.96 }}
                        className="px-5 py-2 rounded-xl flex-shrink-0"
                        style={{ background: "rgba(0,245,255,0.1)", border: "1px solid rgba(0,245,255,0.3)", color: "var(--neon-cyan)", fontFamily: '"Geist Mono", monospace', fontSize: 11, letterSpacing: "0.08em", cursor: "pointer" }}
                      >
                        INVITE
                      </motion.button>
                    </div>
                  </Section>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
