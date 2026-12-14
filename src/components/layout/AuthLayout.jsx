export default function AuthLayout({ title, subtitle, children, footer }) {
  return (
    <div className="auth-page">
      <aside className="auth-aside">
        <div className="brand brand-lg"><span className="brand-mark">S</span>Stockroom</div>
        <div>
          <p className="auth-pitch">Know what’s on your shelves, and what’s about to run out.</p>
          <p className="auth-sub">Manage products, prices and stock from one place.</p>
        </div>
      </aside>
      <main className="auth-main">
        <div className="auth-card">
          <h1>{title}</h1>
          {subtitle && <p className="muted">{subtitle}</p>}
          {children}
          {footer && <p className="auth-footer">{footer}</p>}
        </div>
      </main>
    </div>
  );
}
