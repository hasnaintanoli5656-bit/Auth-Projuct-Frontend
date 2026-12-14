import { NavLink } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

const links = [
  { to: "/", label: "Dashboard", end: true },
  { to: "/products", label: "Products", admin: true },
  { to: "/profile", label: "My profile" },
];

export default function Sidebar({ open, onNavigate }) {
  const { isAdmin } = useAuth();
  return (
    <aside className={`sidebar ${open ? "is-open" : ""}`}>
      <div className="brand"><span className="brand-mark">S</span>Stockroom</div>
      <nav>
        {links.filter((l) => !l.admin || isAdmin).map((l) => (
          <NavLink key={l.to} to={l.to} end={l.end} onClick={onNavigate} className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}>
            {l.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
