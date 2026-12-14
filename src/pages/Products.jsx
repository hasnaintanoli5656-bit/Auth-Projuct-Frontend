import { useMemo, useState } from "react";
import PageHeader from "../components/ui/PageHeader";
import Button from "../components/ui/Button";
import Input from "../components/ui/Input";
import Select from "../components/ui/Select";
import Modal from "../components/ui/Modal";
import ConfirmDialog from "../components/ui/ConfirmDialog";
import Spinner from "../components/ui/Spinner";
import EmptyState from "../components/ui/EmptyState";
import ErrorBanner from "../components/ui/ErrorBanner";
import ProductTable from "../components/products/ProductTable";
import ProductForm from "../components/products/ProductForm";
import { useProducts } from "../hooks/useProducts";
import { useToast } from "../context/ToastContext";

export default function Products() {
  const { products, loading, error, reload, create, update, remove } = useProducts();
  const toast = useToast();
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [editing, setEditing] = useState(null); // null | "new" | product
  const [deleting, setDeleting] = useState(null);
  const [busy, setBusy] = useState(false);

  const categories = useMemo(() => [...new Set(products.map((p) => p.category))].sort(), [products]);
  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return products.filter(
      (p) => (category === "all" || p.category === category) && (!q || p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q))
    );
  }, [products, search, category]);

  const act = async (fn, okMsg, done) => {
    setBusy(true);
    try {
      await fn();
      toast.success(okMsg);
      done();
    } catch (e) {
      toast.error(e.message);
    } finally {
      setBusy(false);
    }
  };

  const save = (data) =>
    editing === "new"
      ? act(() => create(data), "Product added.", () => setEditing(null))
      : act(() => update(editing._id, data), "Changes saved.", () => setEditing(null));

  return (
    <>
      <PageHeader title="Products" subtitle={`${products.length} in your catalogue`} actions={<Button onClick={() => setEditing("new")}>Add product</Button>} />
      <ErrorBanner message={error} onRetry={reload} />
      <div className="toolbar">
        <Input id="search" placeholder="Search products" value={search} onChange={(e) => setSearch(e.target.value)} aria-label="Search products" />
        <Select id="category" value={category} onChange={(e) => setCategory(e.target.value)} aria-label="Category" options={[{ value: "all", label: "All categories" }, ...categories.map((c) => ({ value: c, label: c }))]} />
      </div>

      {loading ? (
        <Spinner />
      ) : filtered.length === 0 ? (
        <EmptyState
          title={products.length ? "No products match your search" : "No products yet"}
          text={products.length ? "Try a different word or category." : "Add your first product to start tracking stock."}
          action={!products.length && <Button onClick={() => setEditing("new")}>Add product</Button>}
        />
      ) : (
        <ProductTable products={filtered} onEdit={setEditing} onDelete={setDeleting} />
      )}

      <Modal open={!!editing} title={editing === "new" ? "Add product" : "Edit product"} onClose={() => setEditing(null)}>
        {editing && (
          <ProductForm initial={editing === "new" ? null : editing} categories={categories} submitting={busy} onSubmit={save} onCancel={() => setEditing(null)} />
        )}
      </Modal>

      <ConfirmDialog
        open={!!deleting}
        title="Delete product"
        message={`“${deleting?.name}” will be removed permanently. This can’t be undone.`}
        confirmLabel="Delete product"
        loading={busy}
        onClose={() => setDeleting(null)}
        onConfirm={() => act(() => remove(deleting._id), "Product deleted.", () => setDeleting(null))}
      />
    </>
  );
}
