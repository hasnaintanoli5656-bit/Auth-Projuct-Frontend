export default function Spinner({ label = "Loading" }) {
  return (
    <div className="center-block" role="status">
      <span className="spinner" />
      <span className="sr-only">{label}</span>
    </div>
  );
}
