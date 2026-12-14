import { CURRENCY } from "../config";
export const formatPrice = (n) =>
  new Intl.NumberFormat("en-PK", { style: "currency", currency: CURRENCY, maximumFractionDigits: 0 }).format(n || 0);
export const formatDate = (d) =>
  d ? new Date(d).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }) : "—";
export const initials = (name = "") => name.slice(0, 2).toUpperCase() || "?";
