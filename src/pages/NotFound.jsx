import { Link } from "react-router-dom";
import EmptyState from "../components/ui/EmptyState";

export default function NotFound() {
  return (
    <div className="center-block">
      <EmptyState title="Page not found" text="That address doesn’t exist." action={<Link className="btn btn-primary btn-md" to="/">Go to dashboard</Link>} />
    </div>
  );
}
