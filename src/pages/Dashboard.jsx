import { Link } from "react-router-dom";
import PageHeader from "../components/ui/PageHeader";
import StatCard from "../components/ui/StatCard";
import Spinner from "../components/ui/Spinner";
import ErrorBanner from "../components/ui/ErrorBanner";
import StockBadge from "../components/products/StockBadge";
import { useAuth } from "../context/AuthContext";
import { useProducts } from "../hooks/useProducts";
import { LOW_STOCK_LIMIT } from "../config";
import { formatPrice } from "../utils/format";

function VerifyNotice() {
  const { user } = useAuth();
  if (user.isEmailVerified) return null;
  return (
    <div className="banner banner-warn">
      <span>Your email isn’t verified yet.</span>
      <Link className="link-btn" to={`/verify-otp?email=${encodeURIComponent(user.email)}`}>Verify now</Link>
    </div>
  );
}

function AdminOverview() {
  const { products, loading, error, reload } = useProducts();
  if (loading) return <Spinner />;
  if (error) return <ErrorBanner message={error} onRetry={reload} />;

  const value = products.reduce((s, p) => s + p.price * p.stock, 0);
  const low = products.filter((p) => p.stock <= LOW_STOCK_LIMIT);
  const categories = new Set(products.map((p) => p.category)).size;

  return (
    <>
      <div className="stats">
        <StatCard label="Products" value={products.length} note={`${categories} categories`} />
        <StatCard label="Inventory value" value={formatPrice(value)} />
        <StatCard label="Need restocking" value={low.length} tone={low.length ? "stat-warn" : ""} note={`${LOW_STOCK_LIMIT} or fewer in stock`} />
      </div>
      <section className="panel">
        <div className="panel-head"><h2>Running low</h2><Link to="/products">All products</Link></div>
        {low.length === 0 ? (
          <p className="muted">Nothing is running low right now.</p>
        ) : (
          <ul className="list">
            {low.slice(0, 6).map((p) => (
              <li key={p._id}><span>{p.name}</span><StockBadge stock={p.stock} /></li>
            ))}
          </ul>
        )}
      </section>
    </>
  );
}

export default function Dashboard() {
  const { user, isAdmin } = useAuth();
  return (
    <>
      <PageHeader title={`Hello, ${user.username}`} subtitle={isAdmin ? "Here’s how your inventory looks today." : "You’re signed in as a member."} />
      <VerifyNotice />
      {isAdmin ? (
        <AdminOverview />
      ) : (
        <section className="panel">
          <h2>Your account</h2>
          <p className="muted">Product management is available to admins. You can update your details any time from your profile.</p>
          <Link className="btn btn-primary btn-md" to="/profile">Open profile</Link>
        </section>
      )}
    </>
  );
}
