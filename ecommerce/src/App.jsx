import { Routes, Route, useLocation, Navigate } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import CustomCursor from "./components/CustomCursor";
import Dashboard from "./pages/Dashboard";
import Customers from "./pages/Customers";
import Campaigns from "./pages/Campaigns";
import Analytics from "./pages/Analytics";
import Settings from "./pages/Settings";
import Login from "./pages/Login";
import { useAuth } from "./context/AuthContext";

// Protects the dashboard shell — redirects to /login when signed out,
// preserving the attempted location so we can return after sign-in.
function RequireAuth({ children }) {
  const { isAuthenticated } = useAuth();
  const location = useLocation();
  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }
  return children;
}

function DashboardShell() {
  const location = useLocation();

  return (
    <div className="noise-overlay" style={{ position: "relative", height: "100vh", overflow: "hidden", background: "var(--bg-void)" }}>
      {/* Animated orbs */}
      <div className="orb-1" />
      <div className="orb-2" />
      <div className="orb-3" />

      {/* Custom cursor */}
      <CustomCursor />

      {/* Layout */}
      <div style={{ position: "relative", zIndex: 2, display: "flex", height: "100vh" }}>
        <Sidebar />

        <div style={{ marginLeft: 260, flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
          <Header />

          <main
            style={{ flex: 1, overflowY: "auto", paddingTop: 64, background: "transparent" }}
          >
            <div style={{ padding: "32px 40px", maxWidth: 1400 }}>
              <AnimatePresence mode="wait">
                <Routes location={location} key={location.pathname}>
                  <Route path="/" element={<Dashboard />} />
                  <Route path="/customers" element={<Customers />} />
                  <Route path="/campaigns" element={<Campaigns />} />
                  <Route path="/analytics" element={<Analytics />} />
                  <Route path="/settings" element={<Settings />} />
                  <Route
                    path="*"
                    element={
                      <div
                        className="flex items-center justify-center"
                        style={{ height: 300, fontFamily: '"Geist Mono", monospace', color: "var(--text-muted)" }}
                      >
                        Page not found
                      </div>
                    }
                  />
                </Routes>
              </AnimatePresence>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const { isAuthenticated } = useAuth();

  return (
    <Routes>
      <Route
        path="/login"
        element={isAuthenticated ? <Navigate to="/" replace /> : <Login />}
      />
      <Route
        path="/*"
        element={
          <RequireAuth>
            <DashboardShell />
          </RequireAuth>
        }
      />
    </Routes>
  );
}
