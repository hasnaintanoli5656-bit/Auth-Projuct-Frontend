import Button from "../ui/Button";
import StockBadge from "./StockBadge";
import { formatPrice, formatDate } from "../../utils/format";

export default function ProductTable({ products, onEdit, onDelete }) {
  return (
    <div className="table-wrap">
      <table className="table">
        <thead>
          <tr><th>Product</th><th>Category</th><th>Price</th><th>Stock</th><th>Added</th><th aria-label="Actions" /></tr>
        </thead>
        <tbody>
          {products.map((p) => (
            <tr key={p._id}>
              <td>
                <div className="cell-product">
                  {p.image ? <img src={p.image} alt="" className="thumb" onError={(e) => (e.currentTarget.style.visibility = "hidden")} /> : <span className="thumb thumb-empty">{p.name?.[0]}</span>}
                  <div>
                    <strong>{p.name}</strong>
                    <p className="muted clamp">{p.description}</p>
                  </div>
                </div>
              </td>
              <td>{p.category}</td>
              <td>{formatPrice(p.price)}</td>
              <td><StockBadge stock={p.stock} /></td>
              <td className="muted">{formatDate(p.createdAt)}</td>
              <td className="row-actions">
                <Button variant="ghost" size="sm" onClick={() => onEdit(p)}>Edit</Button>
                <Button variant="ghost-danger" size="sm" onClick={() => onDelete(p)}>Delete</Button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
