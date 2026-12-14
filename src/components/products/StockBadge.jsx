import Badge from "../ui/Badge";
import { LOW_STOCK_LIMIT } from "../../config";

export default function StockBadge({ stock }) {
  if (stock <= 0) return <Badge tone="danger">Out of stock</Badge>;
  if (stock <= LOW_STOCK_LIMIT) return <Badge tone="warn">{stock} left</Badge>;
  return <Badge tone="ok">{stock} in stock</Badge>;
}
