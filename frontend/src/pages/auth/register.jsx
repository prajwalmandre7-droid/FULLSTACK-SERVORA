
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

import {
  User,
  Mail,
  Phone,
  Lock,
  ArrowRight,
  Loader2
} from "lucide-react";
import { apiRequest, dashboardPathForRole, saveSession } from "../../api";

function Register() {

  const navigate = useNavigate();

  // Store form information
  const [role, setRole] = useState("customer");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  // Manage registration status
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Handle registration form submission
  async function handleRegister(event) {

    event.preventDefault();

    setError("");

    // 1. Validate password
    if (password.length < 6) {
      setError("Password must contain at least 6 characters.");
      return;
    }

    // 2. Check password confirmation
    if (password !== confirmPassword) {
      setError("Passwords do not match!");
      return;
    }

    // 3. Validate mobile number
    if (!/^[0-9]{10}$/.test(phone)) {
      setError("Please enter a valid 10-digit mobile number.");
      return;
    }

    // 4. Prepare user information
    const userData = {
      name: name.trim(),
      email: email.trim().toLowerCase(),
      phone: phone.trim(),
      password: password,
      role: role
    };

    try {

      // Show loading state
      setLoading(true);

      const data = await apiRequest("/auth/register", {
        method: "POST",
        body: userData
      });

      saveSession({ token: data.token, user: data.user });
      navigate(dashboardPathForRole(data.user.role), { replace: true });

    } catch (err) {

      console.error("Registration Error:", err);

      setError(
        err.message || "Unable to connect to the server."
      );

    } finally {

      // Stop loading
      setLoading(false);

    }
  }

  return (

    <div className="auth-page">

      <div className="auth-card register-card">

        {/* Servora Logo */}
        <div className="auth-logo">

          <div className="logo-icon">
            S
          </div>

          <h2>Servora</h2>

        </div>

        <h1>Create Account</h1>

        <p className="auth-subtitle">
          Join Servora and discover reliable services.
        </p>

        <form onSubmit={handleRegister}>

          {/* Full Name */}
          <label>Full Name</label>

          <div className="input-wrapper">

            <User size={19} />

            <input
              type="text"
              placeholder="Enter your full name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              autoComplete="name"
            />

          </div>

          {/* Email */}
          <label>Email Address</label>

          <div className="input-wrapper">

            <Mail size={19} />

            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              autoComplete="email"
            />

          </div>

          {/* Mobile Number */}
          <label>Mobile Number</label>

          <div className="input-wrapper">

            <Phone size={19} />

            <input
              type="tel"
              placeholder="Enter your 10-digit mobile number"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              pattern="[0-9]{10}"
              maxLength={10}
              required
              autoComplete="tel"
            />

          </div>

          {/* Account Type */}
          <label>Register As</label>

          <select
            className="auth-input"
            value={role}
            onChange={(e) => setRole(e.target.value)}
            required
          >

            <option value="customer">
              Customer
            </option>

            <option value="worker">
              Service Worker
            </option>

          </select>

          {/* Password */}
          <label>Password</label>

          <div className="input-wrapper">

            <Lock size={19} />

            <input
              type="password"
              placeholder="Create password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              minLength={6}
              required
              autoComplete="new-password"
            />

          </div>

          {/* Confirm Password */}
          <label>Confirm Password</label>

          <div className="input-wrapper">

            <Lock size={19} />

            <input
              type="password"
              placeholder="Confirm your password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
              autoComplete="new-password"
            />

          </div>

          {/* Display Errors */}
          {error && (

            <div className="auth-error">
              {error}
            </div>

          )}

          {/* Submit Button */}
          <button
            type="submit"
            className="auth-button"
            disabled={loading}
          >

            {loading ? (
              <>
                <Loader2 size={19} />
                Creating Account...
              </>
            ) : (
              <>
                Create Account
                <ArrowRight size={19} />
              </>
            )}

          </button>

        </form>

        {/* Login Navigation */}
        <p className="auth-footer">

          Already have an account?

          <Link to="/login">
            {" "}Login
          </Link>

        </p>

      </div>

    </div>

  );
}

export default Register;