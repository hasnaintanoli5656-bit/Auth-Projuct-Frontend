import { Link, Outlet } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import EmptyState from "../ui/EmptyState";

export default function AdminRoute() {
  const { isAdmin } = useAuth();
  if (!isAdmin)
    return (
      <EmptyState
        title="Admins only"
        text="Your account doesn’t have permission to open this page."
        action={<Link className="btn btn-primary btn-md" to="/">Back to dashboard</Link>}
      />
    );
  return <Outlet />;
}
