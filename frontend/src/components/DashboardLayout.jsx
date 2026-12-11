import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { LogOut, Wrench } from "lucide-react";
import { apiRequest, clearSession } from "../api";
import ThemeToggle from "./ThemeToggle";

export function DashboardLayout({ session, title, description, children }) {
  const navigate = useNavigate();
  const [logoutError, setLogoutError] = useState("");
  const [loggingOut, setLoggingOut] = useState(false);

  async function handleLogout() {
    setLogoutError("");
    setLoggingOut(true);

    try {
      await apiRequest("/auth/logout", {
        method: "POST",
        token: session.token
      });
      clearSession();
      navigate("/login", { replace: true });
    } catch (error) {
      setLogoutError(error.message);
    } finally {
      setLoggingOut(false);
    }
  }

  return (
    <div className="dashboard-page">
      <header className="dashboard-topbar">
        <Link to="/" className="brand dashboard-brand">
          <span className="brand-icon"><Wrench size={21} /></span>
          <span>SERVORA<span className="brand-dot">.</span></span>
        </Link>
        <ThemeToggle />
        <div className="dashboard-account">
          <div className="dashboard-avatar">
            {session.user.name?.charAt(0).toUpperCase() || "S"}
          </div>
          <div className="dashboard-account-copy">
            <strong>{session.user.name}</strong>
            <span>{session.user.role}</span>
          </div>
          <button
            className="button button-quiet"
            type="button"
            onClick={handleLogout}
            disabled={loggingOut}
          >
            <LogOut size={17} /> {loggingOut ? "Signing out..." : "Sign out"}
          </button>
        </div>
      </header>

      <main className="dashboard-main">
        {logoutError && (
          <p className="dashboard-notice notice-error" role="alert">
            Could not sign out: {logoutError}
          </p>
        )}
        <div className="dashboard-heading">
          <div>
            <p className="dashboard-eyebrow">{session.user.role} workspace</p>
            <h1>{title}</h1>
            <p>{description}</p>
          </div>
          <span className="dashboard-live"><i /> Live account</span>
        </div>
        {children}
      </main>
    </div>
  );
}

export function StatCard({ icon: Icon, label, value, detail }) {
  return (
    <article className="stat-card">
      <div className="stat-icon"><Icon size={20} /></div>
      <div>
        <span>{label}</span>
        <strong>{value}</strong>
        {detail && <small>{detail}</small>}
      </div>
    </article>
  );
}

export function StatusPill({ status }) {
  return (
    <span className={`status-pill status-${status}`}>
      {status?.replace("-", " ") || "pending"}
    </span>
  );
}

export function DashboardNotice({ children, kind = "error" }) {
  if (!children) return null;
  return <p className={`dashboard-notice notice-${kind}`} role="status">{children}</p>;
}
