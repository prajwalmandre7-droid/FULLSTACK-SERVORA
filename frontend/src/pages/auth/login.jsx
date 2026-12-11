
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowRight, Loader2, Lock, Mail } from "lucide-react";
import { apiRequest, dashboardPathForRole, saveSession } from "../../api";

function Login() {
  const navigate = useNavigate();

  const [role, setRole] = useState("customer");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleLogin(event) {
    event.preventDefault();
    setError("");
    setLoading(true);

    try {
      const data = await apiRequest("/auth/login", {
        method: "POST",
        body: { email: email.trim().toLowerCase(), password, role }
      });

      saveSession({ token: data.token, user: data.user });
      navigate(dashboardPathForRole(data.user.role), { replace: true });
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="auth-page">

      <div className="auth-card">

        <div className="auth-logo">
          <div className="logo-icon">S</div>
          <h2>Servora</h2>
        </div>

        <h1>Welcome Back!</h1>

        <p className="auth-subtitle">
          Login to continue with Servora services.
        </p>

        <form onSubmit={handleLogin}>

          <label>Account Type</label>

          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="auth-input"
          >
            <option value="customer">Customer</option>
            <option value="worker">Service Worker</option>
            <option value="admin">Administrator</option>
          </select>

          <label>Email Address</label>

          <div className="input-wrapper">
            <Mail size={19} />
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <label>Password</label>

          <div className="input-wrapper">
            <Lock size={19} />
            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="auth-button" disabled={loading}>
            {loading ? (
              <>
                <Loader2 size={19} />
                Signing in...
              </>
            ) : (
              <>
                Login to Account
                <ArrowRight size={19} />
              </>
            )}
          </button>
          {error && <div className="auth-error" role="alert">{error}</div>}

        </form>

        <p className="auth-footer">
          Don't have an account?
          <Link to="/register"> Create Account</Link>
        </p>

      </div>

    </div>
  );
}

export default Login;