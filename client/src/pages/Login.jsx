import { useState } from "react";
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import { apiRequest } from "../utils/api.js";

export default function Login() {
  const { isAuthenticated, login } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [values, setValues] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }

  function updateField(event) {
    setValues((current) => ({ ...current, [event.target.name]: event.target.value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setLoading(true);
    try {
      const authData = await apiRequest("/auth/login", {
        method: "POST",
        body: JSON.stringify(values)
      });
      login(authData);
      navigate(location.state?.from?.pathname || "/dashboard", { replace: true });
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="auth-page">
      <section className="auth-card">
        <Link className="brand auth-brand" to="/login">
          <span className="brand-mark" aria-hidden="true">+</span>
          <span>Medi<span>Track</span></span>
        </Link>
        <div className="auth-heading">
          <span className="eyebrow">WELCOME BACK</span>
          <h1>Good to see you</h1>
          <p>Sign in to keep your medicine routine organized.</p>
        </div>
        <form className="auth-form" onSubmit={handleSubmit}>
          {error && <div className="alert alert--error" role="alert">{error}</div>}
          <label className="field">
            <span>Email address</span>
            <input
              autoComplete="email"
              name="email"
              onChange={updateField}
              placeholder="you@example.com"
              required
              type="email"
              value={values.email}
            />
          </label>
          <label className="field">
            <span>Password</span>
            <input
              autoComplete="current-password"
              name="password"
              onChange={updateField}
              placeholder="Enter your password"
              required
              type="password"
              value={values.password}
            />
          </label>
          <button className="button button--primary button--wide" disabled={loading} type="submit">
            {loading ? "Signing in..." : "Sign in"}
          </button>
        </form>
        <p className="auth-switch">New to MediTrack? <Link to="/register">Create an account</Link></p>
        <p className="disclaimer">MediTrack provides educational in-app reminders only, not medical advice.</p>
      </section>
      <div className="auth-decoration" aria-hidden="true">
        <div className="decorative-orb orb-one" />
        <div className="decorative-orb orb-two" />
        <div className="auth-illustration">
          <span className="illustration-cross">+</span>
          <span className="illustration-caption">A little more organized,<br />one day at a time.</span>
        </div>
      </div>
    </main>
  );
}
