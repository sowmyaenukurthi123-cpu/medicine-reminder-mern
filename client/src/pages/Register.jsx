```jsx
import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import { apiRequest } from "../utils/api.js";

export default function Register() {
  const { isAuthenticated, login } = useAuth();
  const navigate = useNavigate();

  const [values, setValues] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: ""
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }

  function updateField(event) {
    setValues((current) => ({
      ...current,
      [event.target.name]: event.target.value
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");

    if (values.password !== values.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    if (values.password.length < 8) {
      setError("Password must be at least 8 characters.");
      return;
    }

    setLoading(true);

    try {
      const authData = await apiRequest("/api/auth/register", {
        method: "POST",
        body: JSON.stringify({
          name: values.name.trim(),
          email: values.email.trim(),
          password: values.password,
          confirmPassword: values.confirmPassword
        })
      });

      login(authData);
      navigate("/dashboard", { replace: true });

    } catch (requestError) {
      setError(requestError.message || "Registration failed.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="auth-page auth-page--register">
      <section className="auth-card">

        <Link className="brand auth-brand" to="/register">
          <span className="brand-mark" aria-hidden="true">+</span>
          <span>Medi<span>Track</span></span>
        </Link>

        <div className="auth-heading">
          <span className="eyebrow">GET STARTED</span>
          <h1>Create your account</h1>
          <p>Make room for a simpler, more organized routine.</p>
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>

          {error && (
            <div className="alert alert--error" role="alert">
              {error}
            </div>
          )}

          <label className="field">
            <span>Full name</span>
            <input
              autoComplete="name"
              maxLength="80"
              minLength="2"
              name="name"
              onChange={updateField}
              placeholder="Your name"
              required
              value={values.name}
            />
          </label>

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
              autoComplete="new-password"
              minLength="8"
              name="password"
              onChange={updateField}
              placeholder="At least 8 characters"
              required
              type="password"
              value={values.password}
            />
          </label>

          <label className="field">
            <span>Confirm password</span>
            <input
              autoComplete="new-password"
              minLength="8"
              name="confirmPassword"
              onChange={updateField}
              placeholder="Enter your password again"
              required
              type="password"
              value={values.confirmPassword}
            />
          </label>

          <button
            className="button button--primary button--wide"
            disabled={loading}
            type="submit"
          >
            {loading ? "Creating account..." : "Create account"}
          </button>

        </form>

        <p className="auth-switch">
          Already have an account? <Link to="/login">Sign in</Link>
        </p>

        <p className="disclaimer">
          For organization only. Follow your healthcare professional's guidance.
        </p>

      </section>

      <div className="auth-decoration" aria-hidden="true">
        <div className="decorative-orb orb-one" />
        <div className="decorative-orb orb-two" />

        <div className="auth-illustration">
          <span className="illustration-cross">+</span>
          <span className="illustration-caption">
            Build a routine<br />that works for you.
          </span>
        </div>
      </div>
    </main>
  );
}
```