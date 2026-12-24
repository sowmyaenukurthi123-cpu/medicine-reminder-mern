import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export default function Navbar() {
  const { user, logout } = useAuth();
  const initials = user?.name
    ?.split(/\s+/)
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <header className="topbar">
      <Link className="brand" to="/dashboard" aria-label="MediTrack home">
        <span className="brand-mark" aria-hidden="true">+</span>
        <span>Medi<span>Track</span></span>
      </Link>
      <div className="topbar-actions">
        <span className="welcome-label">Hello, {user?.name?.split(" ")[0] || "there"}</span>
        <span className="avatar" aria-hidden="true">{initials || "MT"}</span>
        <button className="button button--text logout-button" onClick={logout} type="button">
          Log out
        </button>
      </div>
    </header>
  );
}
