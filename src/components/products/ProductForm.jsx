import { useState } from "react";
import Input from "../ui/Input";
import Button from "../ui/Button";

const empty = { name: "", description: "", price: "", category: "", stock: "", image: "" };

export default function ProductForm({ initial, categories = [], submitting, onSubmit, onCancel }) {
  const [form, setForm] = useState(initial ? { ...empty, ...initial } : empty);
  const [errors, setErrors] = useState({});
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = (e) => {
    e.preventDefault();
    const errs = {};
    if (!form.name.trim()) errs.name = "Enter a product name.";
    if (!form.description.trim()) errs.description = "Add a short description.";
    if (form.price === "" || Number(form.price) < 0) errs.price = "Enter a valid price.";
    if (!form.category.trim()) errs.category = "Enter a category.";
    if (form.stock === "" || Number(form.stock) < 0) errs.stock = "Enter the stock quantity.";
    setErrors(errs);
    if (Object.keys(errs).length) return;
    onSubmit({
      name: form.name.trim(),
      description: form.description.trim(),
      price: Number(form.price),
      category: form.category.trim(),
      stock: Number(form.stock),
      image: form.image.trim(),
    });
  };

  return (
    <form onSubmit={submit} noValidate className="form-grid">
      <Input label="Name" value={form.name} onChange={set("name")} error={errors.name} className="span-2" />
      <div className="field span-2">
        <label htmlFor="f-description">Description</label>
        <textarea id="f-description" rows={3} value={form.description} onChange={set("description")} className={errors.description ? "has-error" : ""} />
        {errors.description && <p className="field-error">{errors.description}</p>}
      </div>
      <Input label="Price" type="number" min="0" value={form.price} onChange={set("price")} error={errors.price} />
      <Input label="Stock" type="number" min="0" value={form.stock} onChange={set("stock")} error={errors.stock} />
      <div className="field span-2">
        <label htmlFor="f-category">Category</label>
        <input id="f-category" list="category-list" value={form.category} onChange={set("category")} className={errors.category ? "has-error" : ""} />
        <datalist id="category-list">{categories.map((c) => <option key={c} value={c} />)}</datalist>
        {errors.category && <p className="field-error">{errors.category}</p>}
      </div>
      <Input label="Image URL (optional)" value={form.image} onChange={set("image")} className="span-2" placeholder="https://…" />
      <div className="form-actions span-2">
        <Button type="button" variant="ghost" onClick={onCancel}>Cancel</Button>
        <Button type="submit" loading={submitting}>{initial ? "Save changes" : "Add product"}</Button>
      </div>
    </form>
  );
}
