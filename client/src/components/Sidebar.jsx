import { NavLink } from "react-router-dom";

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <p className="sidebar-label">Workspace</p>
      <nav className="sidebar-nav" aria-label="Main navigation">
        <NavLink to="/dashboard" className={({ isActive }) => `nav-link${isActive ? " active" : ""}`}>
          <span className="nav-icon" aria-hidden="true">▦</span> Dashboard
        </NavLink>
        <NavLink to="/medicines/new" className={({ isActive }) => `nav-link${isActive ? " active" : ""}`}>
          <span className="nav-icon" aria-hidden="true">＋</span> Add medicine
        </NavLink>
      </nav>
      <div className="sidebar-note">
        <span className="sidebar-note-icon" aria-hidden="true">✦</span>
        <p>Small steps make routines easier.</p>
      </div>
    </aside>
  );
}
