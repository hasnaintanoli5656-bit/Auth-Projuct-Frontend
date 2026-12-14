import { useAuth } from "../../context/AuthContext";
import Badge from "../ui/Badge";
import Button from "../ui/Button";
import { initials } from "../../utils/format";

export default function Topbar({ onMenu }) {
  const { user, logout, isAdmin } = useAuth();
  return (
    <header className="topbar">
      <button className="icon-btn menu-btn" onClick={onMenu} aria-label="Open menu">☰</button>
      <div className="topbar-user">
        <span className="avatar">{initials(user?.username)}</span>
        <div className="topbar-name">
          <strong>{user?.username}</strong>
          <Badge tone={isAdmin ? "brand" : "neutral"}>{isAdmin ? "Admin" : "Member"}</Badge>
        </div>
        <Button variant="ghost" size="sm" onClick={logout}>Log out</Button>
      </div>
    </header>
  );
}
